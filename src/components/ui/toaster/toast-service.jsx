'use client';

import { useRef, useState } from 'react';
import { toast } from 'react-toastify';

const TYPES = { success: 'success', info: 'info', warning: 'warning', danger: 'error', error: 'error' };
const LABELS = { success: 'Sucesso', info: 'Informação', warning: 'Atenção', error: 'Erro' };

/** Accessible notification content with an optional, async-safe action. */
function ToastContent({ message, title, type, action, closeToast, toastProps }) {
  const [pending, setPending] = useState(false);
  const running = useRef(false);
  const contentRef = useRef(null);

  const handleAction = async () => {
    if (running.current) return;
    running.current = true;
    setPending(true);
    toast.pause({ id: toastProps.toastId });

    try {
      await action.onClick();
      if (action.closeOnClick !== false) closeToast('action');
    } catch {
      toaster.danger('Não foi possível executar a ação. Tente novamente.', { duration: false });
    } finally {
      running.current = false;
      setPending(false);
      if (!contentRef.current?.contains(document.activeElement) && !contentRef.current?.matches(':hover')) {
        toast.play({ id: toastProps.toastId });
      }
    }
  };

  return (
    <div
      ref={contentRef}
      className='app-toast-content'
      onFocusCapture={() => toast.pause({ id: toastProps.toastId })}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) toast.play({ id: toastProps.toastId });
      }}
    >
      <div className='app-toast-text'>
        <strong className='app-toast-title'>{title || LABELS[type]}</strong>
        <div className='app-toast-message'>{message}</div>
        {action && (
          <button type='button' className='app-toast-action' onClick={handleAction} disabled={pending}>
            {pending ? 'Aguarde…' : action.label}
          </button>
        )}
      </div>
      <button
        type='button'
        className='app-toast-close'
        aria-label='Fechar notificação'
        onClick={() => closeToast('dismiss')}
      >
        <span aria-hidden='true'>×</span>
      </button>
    </div>
  );
}

/**
 * Show a client-side toast and return its ID.
 * duration: milliseconds (default 5000), false or null for manual dismissal.
 * action: { label, onClick, closeOnClick?: boolean }; supports async callbacks.
 * id: stable ID for duplicate prevention. position: React-Toastify position.
 */
function show(message, options = {}) {
  if (typeof window === 'undefined') return undefined;

  const {
    type = 'info',
    title,
    duration = 5000,
    action,
    id,
    position = 'top-right',
  } = options;

  if (duration !== false && duration !== null && (!Number.isFinite(duration) || duration <= 0)) {
    throw new TypeError('duration deve ser um número positivo, false ou null.');
  }
  if (action && (typeof action.onClick !== 'function' || !action.label)) {
    throw new TypeError('action deve informar label e onClick.');
  }

  const severity = TYPES[type] || 'info';

  return toast(
    (props) => <ToastContent {...props} message={message} title={title} type={severity} action={action} />,
    {
      type: severity,
      toastId: id,
      position,
      autoClose: duration === null ? false : duration,
      hideProgressBar: duration === false || duration === null,
      className: 'app-toast',
      role: severity === 'error' || severity === 'warning' ? 'alert' : 'status',
      closeOnClick: false,
      closeButton: false,
      draggable: false,
    },
  );
}

/** Global API for client components, hooks and browser-side services. */
export const toaster = {
  show,
  success: (message, options) => show(message, { ...options, type: 'success' }),
  info: (message, options) => show(message, { ...options, type: 'info' }),
  warning: (message, options) => show(message, { ...options, type: 'warning' }),
  danger: (message, options) => show(message, { ...options, type: 'danger' }),
  error: (message, options) => show(message, { ...options, type: 'danger' }),
  dismiss: (id) => toast.dismiss(id),
  clear: () => {
    toast.dismiss();
    toast.clearWaitingQueue();
  },
};

/** Same stable API when the caller prefers a hook. No per-page provider is needed. */
export function useToaster() {
  return toaster;
}
