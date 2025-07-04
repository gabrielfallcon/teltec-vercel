import axios from 'axios';

const RD_API_URL =
  'https://api.rd.services/platform/conversions?api_key=d5b8a8bc97ad5fb1472313d25cec3a56';

export async function submitToRDStation(email: string): Promise<void> {
  try {
    await axios.post(
      RD_API_URL,
      {
        event_type: 'CONVERSION',
        payload: {
          email,
        },
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      }
    );
  } catch (error) {
    console.error('Erro ao enviar para RD Station:', error);
    throw error;
  }
}
