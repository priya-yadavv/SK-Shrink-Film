export const runtime = 'nodejs';

const MAX_BODY_BYTES = 12_000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+()0-9.\s-]{7,20}$/;

function clean(value: unknown, maxLength: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function reply(error: string, status: number) {
  return Response.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > MAX_BODY_BYTES) return reply('Your enquiry is too large. Please shorten the details and try again.', 413);

  const origin = request.headers.get('origin');
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host) return reply('The request could not be verified. Refresh the page and try again.', 403);
    } catch {
      return reply('The request could not be verified. Refresh the page and try again.', 403);
    }
  }

  let body: Record<string, unknown>;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
      return reply('Your enquiry is too large. Please shorten the details and try again.', 413);
    }
    const parsed: unknown = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return reply('Please check your enquiry details and try again.', 400);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return reply('Please check your enquiry details and try again.', 400);
  }

  // Quietly accept bot submissions without forwarding them to the business inbox.
  if (clean(body.website, 200)) return Response.json({ success: true }, { headers: { 'Cache-Control': 'no-store' } });

  const name = clean(body.name, 100);
  const company = clean(body.company, 120);
  const email = clean(body.email, 254);
  const phone = clean(body.phone, 20);
  const requirement = clean(body.requirement, 160);
  const quantity = clean(body.quantity, 80);
  const message = clean(body.message, 3000);

  if (!name || !email || !phone || !requirement || !message) return reply('Please complete all required fields.', 400);
  if (!emailPattern.test(email)) return reply('Enter a valid email address.', 400);
  if (!phonePattern.test(phone) || phone.replace(/\D/g, '').length < 7) return reply('Enter a valid phone number.', 400);
  if (message.length < 10) return reply('Please add a little more detail to your inquiry (at least 10 characters).', 400);
  if ([name, company, requirement, quantity, message].some((value) => /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(value))) {
    return reply('Some characters in the enquiry could not be accepted. Please review the text and try again.', 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error('Inquiry email configuration is incomplete. Set RESEND_API_KEY, INQUIRY_TO_EMAIL, and RESEND_FROM_EMAIL.');
    return reply('The enquiry service is temporarily unavailable. Please call us directly at 7374000034.', 503);
  }

  const lines = [
    `Name: ${name}`,
    `Company: ${company || 'Not provided'}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Product requirement: ${requirement}`,
    `Required quantity: ${quantity || 'Not provided'}`,
    '',
    'Inquiry details:',
    message,
  ];

  try {
    const mailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Website inquiry from ${name}`,
        text: lines.join('\n'),
      }),
      signal: AbortSignal.timeout(10_000),
      cache: 'no-store',
    });

    if (!mailResponse.ok) {
      const providerError = await mailResponse.text();
      console.error('Inquiry email provider rejected the message:', mailResponse.status, providerError.slice(0, 500));
      return reply('We could not send your enquiry right now. Please try again shortly or call us directly at 7374000034.', 502);
    }
    return Response.json({ success: true }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('Inquiry email delivery failed:', error);
    return reply('We could not send your enquiry right now. Please try again shortly or call us directly at 7374000034.', 502);
  }
}
