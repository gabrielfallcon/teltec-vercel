import { NextResponse, NextRequest } from 'next/server';

const API_URL = 'https://abundant-diamond-dbc23c137e.strapiapp.com/api';

export const dynamic = 'force-dynamic';
export const revalidate = 86400; // 24h

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;

    const locale = req.nextUrl.searchParams.get('locale') || 'pt';

    const url = `${API_URL}/posts?locale=${locale}&filters[slugId][$eq]=${slug}&populate[author][populate]=photo&populate[image][fields]=url,alternativeText,width,height&populate[imageMobile][fields]=url,alternativeText,width,height`;

    const res = await fetch(url, {
      next: { revalidate: 86400 },
    });

    console.log(res, 'res');

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Erro ao buscar post' },
        { status: res.status }
      );
    }

    const data = await res.json();

    return NextResponse.json(data.data[0] ?? null);
  } catch (error) {
    console.error('Error fetching post by slug:', error);

    return NextResponse.json({ error: 'Erro interno' }, { status: 500 });
  }
}
