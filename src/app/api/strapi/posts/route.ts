import { NextRequest, NextResponse } from 'next/server';

const API_URL = 'https://abundant-diamond-dbc23c137e.strapiapp.com/api';

export const dynamic = 'force-dynamic';
export const revalidate = 3600; // 1h

export async function GET(req: NextRequest) {
  try {
    const locale = req.nextUrl.searchParams.get('locale') || 'pt';

    const url = `${API_URL}/posts?locale=${locale}&populate[author][populate]=photo&populate=topic&pagination[pageSize]=100&sort=createdAt:desc`;

    const res = await fetch(url, {
      next: { revalidate: 3600 },
    });

    const data = await res.json();

    return NextResponse.json(data.data);
  } catch (err) {
    return console.log(err, 'Error');
  }
}
