'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState, useRef } from 'react';
import styles from './rdStationForm.module.scss';

declare global {
  interface Window {
    RDStationForms: any;
  }
}

export default function RDStationForm() {
  const [showModal, setShowModal] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);
  const originalAlertRef = useRef<typeof window.alert | null>(null);
  const restoreTimerRef = useRef<number | null>(null);

  useEffect(() => {
    // evita duplicar scripts
    if (document.getElementById('rdstation-script')) {
      attachSubmitListener();
      return;
    }

    // Injeta script RD
    const script = document.createElement('script');
    script.id = 'rdstation-script';
    script.src =
      'https://d335luupugsy2.cloudfront.net/js/rdstation-forms/stable/rdstation-forms.min.js';
    script.async = true;

    script.onload = () => {
      if (window.RDStationForms) {
        const instance = new window.RDStationForms(
          'site-c58504a6ec525ccbc058',
          null
        );
        instance.createForm();

        // Anexa listener de submit assim que possível
        setTimeout(() => attachSubmitListener(), 600);
      } else {
        console.error('RDStationForms não disponível após onload');
      }
    };

    document.body.appendChild(script);

    // cleanup
    return () => {
      if (restoreTimerRef.current) window.clearTimeout(restoreTimerRef.current);
      restoreAlert();
    };
  }, []);

  function restoreAlert() {
    if (originalAlertRef.current) {
      window.alert = originalAlertRef.current;
      originalAlertRef.current = null;
    }
  }

  function attachSubmitListener() {
    const container = document.getElementById('site-c58504a6ec525ccbc058');
    if (!container) {
      setTimeout(attachSubmitListener, 400);
      return;
    }

    const form = container.querySelector('form') as HTMLFormElement | null;
    if (!form) {
      setTimeout(attachSubmitListener, 400);
      return;
    }

    formRef.current = form;
    form.removeEventListener('submit', handleSubmitCapture as EventListener);
    form.addEventListener('submit', handleSubmitCapture as EventListener, {
      capture: true,
    });
  }

  function handleSubmitCapture(e: Event) {
    // mostra mensagem imediatamente
    setShowModal(true);
    console.log(e);
    // desabilita alert do RD
    if (!originalAlertRef.current) {
      originalAlertRef.current = window.alert.bind(window);
      window.alert = (() => {}) as typeof window.alert;
    }

    // restaura alert depois de 6s
    if (restoreTimerRef.current) window.clearTimeout(restoreTimerRef.current);
    restoreTimerRef.current = window.setTimeout(() => {
      restoreAlert();
      restoreTimerRef.current = null;
    }, 6000);
  }

  function onOkClick() {
    const f = formRef.current;
    if (f) {
      try {
        f.reset();
        (
          f.querySelectorAll('input, textarea, select') as NodeListOf<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
          >
        ).forEach(el => {
          if (el.tagName.toLowerCase() === 'input')
            (el as HTMLInputElement).value = '';
          if (el.tagName.toLowerCase() === 'textarea')
            (el as HTMLTextAreaElement).value = '';
          if (el.tagName.toLowerCase() === 'select')
            (el as HTMLSelectElement).selectedIndex = 0;
        });
      } catch (err) {
        console.warn('Erro ao resetar o form', err);
      }
    }

    restoreAlert();
    if (restoreTimerRef.current) {
      window.clearTimeout(restoreTimerRef.current);
      restoreTimerRef.current = null;
    }
    setShowModal(false);
  }

  return (
    <>
      <div
        className={styles.contentForm}
        id="site-c58504a6ec525ccbc058"
        role="main"
      ></div>
    </>
  );
}
