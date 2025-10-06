export async function submitToRDStationService(data: {
  name: string;
  email: string;
  phone: string;
  enterprise: string;
  message: string;
}) {
  try {
    const response = await fetch(
      'https://api.rd.services/platform/conversions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // ⚠️ Aqui precisa do access token da RD
          Authorization: `Bearer ${process.env.RD_ACCESS_TOKEN}`,
        },
        body: JSON.stringify({
          event_type: 'CONVERSION',
          event_family: 'CDP',
          payload: {
            conversion_identifier: 'formulario-site', // nome que vc escolhe no RD
            name: data.name,
            email: data.email,
            phone: data.phone,
            company_name: data.enterprise,
            message: data.message,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Erro na API RD: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Erro ao enviar dados para RD Station:', error);
    throw error;
  }
}
