export async function submitToRDStation(email: string): Promise<void> {
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = 'https://www.rdstation.com.br/api/landing_pages/YOUR_FORM_ID';
  form.target = '_blank';

  const emailInput = document.createElement('input');
  emailInput.name = 'email';
  emailInput.value = email;
  form.appendChild(emailInput);

  document.body.appendChild(form);
  form.submit();
  document.body.removeChild(form);
}

// export async function submitToRDStation(email: string): Promise<'success' | 'failed'> {
//   const RD_TOKEN = 'SEU_TOKEN_PUBLICO_RD'; // Substitua pelo token público
//   const IDENTIFIER = 'newsletter_site';    // Nome do evento configurado no RD

//   try {
//     const response = await fetch('https://api.rd.services/platform/conversions', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         Authorization: `Bearer ${RD_TOKEN}`,
//       },
//       body: JSON.stringify({
//         event_type: 'CONVERSION',
//         event_family: 'CDP',
//         payload: {
//           conversion_identifier: IDENTIFIER,
//           email: email,
//         },
//       }),
//     });

//     if (response.ok) {
//       return 'success';
//     } else {
//       return 'failed';
//     }
//   } catch (error) {
//     console.error('Erro ao enviar lead para RD Station:', error);
//     return 'failed';
//   }
// }
