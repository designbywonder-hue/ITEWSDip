import { NextResponse } from 'next/server';
export async function GET() {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  return NextResponse.json({
    hasKey: !!apiKey,
    keyPrefix: apiKey ? apiKey.substring(0, 14) + '...' : 'NOT SET',
    keyLength: apiKey?.length || 0,
  });
}
