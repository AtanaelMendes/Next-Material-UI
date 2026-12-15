'use client';

import { useState } from 'react';
import { toaster } from './toast-service';

const buttonClass = 'rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-content shadow-sm hover:bg-hover';

export default function ToasterDemo() {
  const [actions, setActions] = useState(0);

  return (
    <section id='toaster' className='mb-16 scroll-mt-20'>
      <h2 className='mb-3 text-2xl font-bold text-content'>Toaster global</h2>
      <p className='mb-4 text-sm text-content-secondary'>
        Fechamento em 5 segundos, pausa ao interagir, tema automático e ação opcional.
        Use o botão de tema para conferir claro e escuro, inclusive com notificações abertas.
      </p>
      <div className='flex flex-wrap gap-3'>
        {['success', 'info', 'warning', 'danger'].map((type) => (
          <button key={type} type='button' className={buttonClass}
            onClick={() => toaster[type](`Notificação ${type} com fechamento em 5 segundos.`)}>
            {type}
          </button>
        ))}
        <button type='button' className={buttonClass}
          onClick={() => toaster.warning('Esta notificação aguarda seu fechamento.', { duration: false })}>
          Apenas manual
        </button>
        <button type='button' className={buttonClass}
          onClick={() => toaster.info('Execute uma ação sem sair desta tela.', {
            duration: false,
            action: { label: 'Executar ação', onClick: () => setActions((value) => value + 1) },
          })}>
          Com ação
        </button>
        <button type='button' className={buttonClass} onClick={toaster.clear}>Limpar notificações</button>
      </div>
      <p className='mt-4 text-sm text-content-secondary' data-testid='toaster-action-count'>Ações executadas: {actions}</p>
      <pre className='mt-4 overflow-x-auto rounded-lg bg-surface-secondary p-4 text-xs text-content'>
        {example}
      </pre>
    </section>
  );
}

const example = `import { toaster, useToaster } from '@/components/ui/toaster';

toaster.success('Registro salvo.');
toaster.danger('Falha ao salvar.', { duration: false });
toaster.info('Cartão disponível.', {
  title: 'Competência fechada',
  duration: false,
  action: {
    label: 'Ver cartão',
    onClick: () => router.push('/jornada/funcionarios'),
  },
});`;
