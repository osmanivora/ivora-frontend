import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const phoneNumber = body?.phoneNumber?.trim();

    if (!phoneNumber) {
      return NextResponse.json({ error: 'Number required' }, { status: 400 });
    }

    // Recommend E.164 like +17035550199
    if (!phoneNumber.startsWith('+')) {
      return NextResponse.json(
        { error: 'Use international format, e.g. +17035550199' },
        { status: 400 }
      );
    }

    const privateKey = process.env.VAPI_PRIVATE_KEY;
    const phoneNumberId = process.env.VAPI_PHONE_ID;
    const assistantId = process.env.VAPI_ASSISTANT_ID;

    if (!privateKey || !phoneNumberId || !assistantId) {
      return NextResponse.json({ error: 'Server not configured' }, { status: 500 });
    }

    const vapiRes = await fetch('https://api.vapi.ai/call/phone', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${privateKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        phoneNumberId,
        assistantId,
        customer: { number: phoneNumber },
      }),
    });

    if (!vapiRes.ok) {
      const text = await vapiRes.text().catch(() => '');
      return NextResponse.json(
        { error: 'Vapi call failed', details: text.slice(0, 500) },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Internal Error' }, { status: 500 });
  }
}
