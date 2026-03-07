import { NextResponse } from 'next/server';

const API_URL = 'https://abundant-diamond-dbc23c137e.strapiapp.com/api';

export const revalidate = 86400; // 24h

export async function GET() {
  try {
    const res = await fetch(`${API_URL}/homes`, {
      next: { revalidate: 86400 },
    });

    const data = await res.json();

    return NextResponse.json(data.data[0]);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao buscar home' }, { status: 500 });
  }
}
