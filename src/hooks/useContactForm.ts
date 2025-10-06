import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { submitToRDStation } from '@/services/rdStationService';

export type ServiceFormData = {
  name: string;
  email: string;
  phone: string;
  enterprise: string;
  message: string;
};

type ContactFormProps = {
  email: string;
};

type Status = 'idle' | 'loading' | 'success' | 'error';

export function useServiceForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ServiceFormData>({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      enterprise: '',
      message: '',
    },
  });

  const [status, setStatus] = useState<Status>('idle');

  // Função que envia para o endpoint Next.js
  const submitToRDStation = async (data: ServiceFormData) => {
    const response = await fetch('/api/rdstation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Erro ao enviar para RD Station');
    }

    return response.json();
  };

  const onSubmit = async (data: ServiceFormData) => {
    try {
      setStatus('loading');
      await submitToRDStation(data);
      setStatus('success');
      reset();
    } catch (error) {
      console.error('Erro ao enviar para RD Station:', error);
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

export function useContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormProps>();

  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async ({ email }: ContactFormProps) => {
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
