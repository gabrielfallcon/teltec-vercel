import { ServiceFormData } from '@/hooks/useContactForm';
import { NextResponse } from 'next/server';

// Endpoint que será chamado via POST
export async function POST(req: Request) {
  try {
    const data: ServiceFormData = await req.json();

    // Verifica se os campos obrigatórios estão presentes
    if (!data.name || !data.email || !data.phone) {
      return NextResponse.json(
        { error: 'Campos obrigatórios ausentes.' },
        { status: 400 }
      );
    }

    const RD_TOKEN = 'd5b8a8bc97ad5fb1472313d25eec3a56';

    if (!RD_TOKEN) {
      console.error('RD_TOKEN_PUBLIC não configurado.');
      return NextResponse.json(
        { error: 'Token da RD Station não configurado no servidor.' },
        { status: 500 }
      );
    }

    // Corpo do evento que a RD Station espera
    const payload = {
      event_type: 'CONVERSION',
      event_family: 'CDP',
      payload: {
        conversion_identifier: 'formulario_de_servico_site', // nome do evento de conversão
        name: data.name,
        email: data.email,
        personal_phone: data.phone,
        company_name: data.enterprise,
        message: data.message,
        cf_origem: 'site',
      },
    };

    // Faz a requisição para a RD Station
    const response = await fetch(
      `https://api.rd.services/platform/conversions?api_key=${RD_TOKEN}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error('Erro ao enviar para RD Station:', result);
      return NextResponse.json(
        { error: 'Erro ao enviar para RD Station', details: result },
        { status: response.status }
      );
    }

    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error('Erro interno na rota RD Station:', error);
    return NextResponse.json(
      { error: 'Erro interno no servidor' },
      { status: 500 }
    );
  }
}
