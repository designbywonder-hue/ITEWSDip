import { NextResponse } from 'next/server';

export const maxDuration = 30;

export async function POST(request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: 'ANTHROPIC_API_KEY is not set in Vercel Environment Variables.' },
      { status: 500 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(body),
    });

    let data;
    try { data = await res.json(); } catch {
      return NextResponse.json({ error: `Anthropic non-JSON response (${res.status})` }, { status: 502 });
    }

    if (!res.ok) {
      return NextResponse.json(
        { error: data?.error?.message || `Anthropic error ${res.status}` },
        { status: res.status }
      );
    }

    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: `Network error: ${err.message}` }, { status: 502 });
  }
}
