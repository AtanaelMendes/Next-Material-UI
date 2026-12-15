'use client';

import { useEffect } from 'react';
import { ToastContainer, toast, Slide } from 'react-toastify';

/** Single notification host. Mount once in the root layout, inside ThemeProvider. */
export default function Toaster() {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        toast.dismiss();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <ToastContainer
      className='app-toaster'
      position='top-right'
      autoClose={5000}
      limit={3}
      newestOnTop={false}
      closeOnClick={false}
      draggable={false}
      pauseOnHover
      pauseOnFocusLoss
      closeButton={false}
      transition={Slide}
      role='status'
      ariaLabel='Notificações'
    />
  );
}
