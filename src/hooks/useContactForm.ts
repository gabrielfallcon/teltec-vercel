import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { submitToRDStation } from '@/services/rdStationService';

type ServiceFormData = {
  name: string;
  email: string;
  phone: string;
  enterprise: string;
  message: string;
};

type ContactFormProps = {
  email: string;
};

type Status = 'idle' | 'success' | 'error';

export function useServiceForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ServiceFormData>();

  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async ({ email }: ServiceFormData) => {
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
