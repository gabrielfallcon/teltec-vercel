'use client';

import { InputFieldTag } from '@/components/input-field';
import { ButtonTag } from '@/components/button';

import styles from './newsletter-form.module.scss';
import { useContactForm } from '@/hooks/useContactForm';

function NewsletterFormComponent() {
  const { register, handleSubmit, errors, onSubmit, status, retry } =
    useContactForm();

  const renderContent = () => {
    if (status === 'success') {
      return (
        <div className={styles.feedback}>
          <h3>Sua solicitação foi enviada! ✅</h3>
          <p>Em breve nossa equipe entrará em contato com você</p>
        </div>
      );
    }

    if (status === 'error') {
      return (
        <div className={styles.feedback}>
          <h3>Não foi possível enviar sua solicitação</h3>
          <p>Por favor, tente novamente.</p>

          <ButtonTag
            label="Tentar novamente"
            size="lg"
            variant="inverse"
            onClick={retry}
          />
        </div>
      );
    }

    return (
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <h2>E-mail</h2>

        <InputFieldTag
          placeholder="Digite seu e-mail"
          type="email"
          name="email"
          register={register('email', {
            required: 'O e-mail é obrigatório',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'E-mail inválido',
            },
          })}
          error={errors.email?.message}
        />

        <ButtonTag
          type="submit"
          label="Entrar em contato"
          size="lg"
          variant="inverse"
        />
      </form>
    );
  };

  return <>{renderContent()}</>;
}

export default NewsletterFormComponent;
