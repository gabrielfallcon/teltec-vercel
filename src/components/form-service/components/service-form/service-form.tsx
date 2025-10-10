'use client';

import { InputFieldTag } from '@/components/input-field';
import { ButtonTag } from '@/components/button';

import styles from './service-form.module.scss';
import { useServiceForm } from '@/hooks/useContactForm';
// import Script from 'next/script';

function NewsletterFormComponent() {
  const { register, handleSubmit, errors, onSubmit, status, retry } =
    useServiceForm();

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
      <form
        role="main"
        id="teste-site-cbd4788b8536b832ce7e"
        onSubmit={handleSubmit(onSubmit)}
        className={styles.form}
      >
        <div>
          <InputFieldTag
            placeholder="Nome"
            type="text"
            name="name"
            register={register('name', {
              required: 'O nome é obrigatório',
            })}
            error={errors.name?.message}
          />
        </div>

        <div>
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
        </div>

        <div>
          <InputFieldTag
            placeholder="Telefone"
            type="text"
            name="phone"
            register={register('phone', {
              required: 'O telefone é obrigatório',
            })}
            error={errors.phone?.message}
          />
        </div>

        <div>
          <InputFieldTag
            placeholder="Empresa"
            type="text"
            name="enterprise"
            register={register('enterprise', {
              required: 'A empresa é obrigatória',
            })}
            error={errors.enterprise?.message}
          />
        </div>

        <div>
          <InputFieldTag
            placeholder="assunto"
            type="text"
            name="message"
            register={register('message', {
              required: 'A empresa é obrigatória',
            })}
            error={errors.message?.message}
          />
        </div>

        <ButtonTag
          type="submit"
          label="Falar com especialista"
          size="lg"
          variant="primary"
        />

        {/* Scripts da RD Station */}
        {/* <Script
          src="https://d335luupugsy2.cloudfront.net/js/rdstation-forms/stable/rdstation-forms.min.js"
          strategy="afterInteractive"
        />
        <Script id="rd-form">
          {`new RDStationForms('teste-site-cbd4788b8536b832ce7e', 'null').createForm();`}
        </Script> */}
      </form>
    );
  };

  return <>{renderContent()}</>;
}

export default NewsletterFormComponent;
