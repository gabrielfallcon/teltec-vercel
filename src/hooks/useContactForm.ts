import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { submitToRDStation } from '@/services/rdStationService';

type ContactFormData = {
  email: string;
};

type Status = 'idle' | 'success' | 'error';

export function useContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async ({ email }: ContactFormData) => {
    try {
      await submitToRDStation(email);
      setStatus('success');
      reset();
    } catch (error) {
      console.error('Erro ao enviar e-mail para RD Station:', error);
      setStatus('error');
    }
  };

  const retry = () => setStatus('idle');

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    status,
    retry,
  };
}
