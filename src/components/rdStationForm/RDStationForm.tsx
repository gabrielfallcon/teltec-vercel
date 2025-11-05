'use client';
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect } from 'react';
import styles from './rdStationForm.module.scss';

declare global {
  interface Window {
    RDStationForms?: any;
  }
}

interface RDStationFormProps {
  formId: string;
  token?: string | null; // geralmente é 'null' mesmo
  className?: string;
}

export default function RDStationForm({
  formId,
  token = null,
  className,
}: RDStationFormProps) {
  useEffect(() => {
    // evita duplicar o script do RD
    const existingScript = document.getElementById('rdstation-script');

    const initializeForm = () => {
      if (!window.RDStationForms) return;

      // previne inicialização duplicada
      const container = document.getElementById(formId);
      if (!container || container.dataset.loaded === 'true') return;

      new window.RDStationForms(formId, token).createForm();
      container.dataset.loaded = 'true'; // marca como carregado
    };

    if (existingScript) {
      // script já existe, inicializa direto
      initializeForm();
    } else {
      // injeta script RD
      const script = document.createElement('script');
      script.id = 'rdstation-script';
      script.src =
        'https://d335luupugsy2.cloudfront.net/js/rdstation-forms/stable/rdstation-forms.min.js';
      script.async = true;
      script.onload = () => initializeForm();

      document.body.appendChild(script);
    }

    // segurança: se demorar pra carregar, tenta de novo
    const retry = setTimeout(initializeForm, 1200);

    return () => clearTimeout(retry);
  }, [formId, token]);

  return (
    <div
      id={formId}
      role="main"
      className={`${styles.contentForm} ${className || ''}`}
    />
  );
}
