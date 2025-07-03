import axios from 'axios';

const RD_API_URL = 'https://api.rd.services/platform/conversions';
const RD_ACCESS_TOKEN = process.env.NEXT_PUBLIC_RD_ACCESS_TOKEN || '';

export async function submitToRDStation(email: string): Promise<void> {
  try {
    await axios.post(
      RD_API_URL,
      {
        event_type: 'CONVERSION',
        payload: {
          email,
          // adicione mais campos se quiser (nome, telefone, etc.)
        },
      },
      {
        headers: {
          Authorization: `Bearer ${RD_ACCESS_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error) {
    console.error('Erro ao enviar para RD Station:', error);
    throw error;
  }
}
