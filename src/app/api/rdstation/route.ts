import { NextResponse } from 'next/server';
import { ServiceFormData } from '@/hooks/useContactForm';

export async function POST(req: Request) {
  try {
    const data: ServiceFormData = await req.json();

    if (!data.name || !data.email || !data.phone) {
      return NextResponse.json(
        { error: 'Campos obrigatórios ausentes.' },
        { status: 400 }
      );
    }

    // // Token público do formulário RD Station (pegue no painel do formulário)
    // const RD_TOKEN = 'd5b8a8bc97ad5fb1472313d25eec3a56';

    // // Nome EXATO do formulário que aparece no painel da RD Station
    // const formIdentifier = 'teste-site'; // sem espaços e sem acentos

    // ⚠️ Token público do formulário da aba "Formulários"
    const RD_TOKEN = 'd5b8a8bc97ad5fb1472313d25eec3a56';
    // ⚠️ Identificador do formulário (veja instruções abaixo)
    const FORM_IDENTIFIER = 'teste-site-cbd4788b8536b832ce7e-site'; // use o ID exato do formulário criado

    // Corpo esperado pela RD Station
    const payload = {
      token_rdstation: RD_TOKEN,
      identificador: FORM_IDENTIFIER,
      nome: data.name,
      email: data.email,
      telefone: data.phone,
      empresa: data.enterprise,
      mensagem: data.message,
      origem: 'site',
    };

    const response = await fetch(
      'https://www.rdstation.com.br/api/1.3/conversions',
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
      { error: 'Erro interno no servidor', details: String(error) },
      { status: 500 }
    );
  }
}
