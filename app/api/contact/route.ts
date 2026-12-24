import { NextRequest, NextResponse } from 'next/server';
import { validateEmail, validatePhone } from '@/lib/utils';
import { clientIp, rateLimit } from '@/lib/rate-limit';
import { programs, site } from '@/lib/site';

const interestLabels: Record<string, string> = {
  membership: `Gym membership (₹${site.monthlyFee}/month)`,
  pt: 'Personal training (not sure which)',
};
programs.forEach((p) => {
  interestLabels[p.slug] = `Personal training: ${p.title}`;
});

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: NextRequest) {
  // Rate limit: 5 messages per IP per 10 minutes.
  if (!rateLimit(`contact:${clientIp(req)}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json(
      { error: 'Too many messages in a short time. Please try again later, or call or WhatsApp us.' },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (clean(body.company, 100)) {
    return NextResponse.json({ message: 'Thanks! We will be in touch soon.' });
  }

  // Speed trap: the form reports how long it was open. Humans need a few
  // seconds; bots that post instantly (or skip the form) get a fake success.
  const elapsedMs = Number(body.elapsedMs);
  if (!Number.isFinite(elapsedMs) || elapsedMs < 3000) {
    return NextResponse.json({ message: 'Thanks! We will be in touch soon.' });
  }

  const name = clean(body.name, 100);
  const phone = clean(body.phone, 20).replace(/[\s-]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, '');
  const email = clean(body.email, 200);
  const interest = clean(body.interest, 40);
  const preferredTime = clean(body.preferredTime, 40);
  const message = clean(body.message, 2000);

  const errors: Record<string, string> = {};
  if (!name) errors.name = 'Please enter your name';
  if (!validatePhone(phone)) errors.phone = 'Please enter a valid 10-digit mobile number';
  if (email && !validateEmail(email)) errors.email = 'Please enter a valid email address';
  if (!interestLabels[interest]) errors.interest = 'Please choose what you are interested in';
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: 'Please check the form', fields: errors }, { status: 400 });
  }

  let saved = false;
  let emailed = false;

  // Both modules are imported lazily so a missing MONGODB_URI or SMTP config
  // does not stop the other delivery method from working.
  try {
    const { connectDB } = await import('@/lib/mongodb');
    const { default: Enquiry } = await import('@/lib/models/Enquiry');
    await connectDB();
    await Enquiry.create({ name, phone, email: email || undefined, interest, preferredTime, message });
    saved = true;
  } catch (error) {
    console.error('Enquiry save error:', error);
  }

  try {
    const { sendEmail } = await import('@/lib/email');
    const rows: [string, string][] = [
      ['Name', name],
      ['Phone', phone],
      ['Email', email || 'Not given'],
      ['Interested in', interestLabels[interest]],
      ['Preferred time', preferredTime || 'Not given'],
      ['Message', message || '-'],
    ];
    const html = `
      <h2>New enquiry from the website</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows
          .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v).replace(/\n/g, '<br>')}</td></tr>`)
          .join('')}
      </table>`;
    const to = process.env.CONTACT_TO || process.env.SMTP_USER;
    if (to) emailed = await sendEmail(to, `New enquiry: ${name} (${interestLabels[interest]})`, html);
  } catch (error) {
    console.error('Enquiry email error:', error);
  }

  if (!saved && !emailed) {
    return NextResponse.json(
      { error: 'Sorry, we could not send your message right now. Please call or WhatsApp us instead.' },
      { status: 500 }
    );
  }

  return NextResponse.json({ message: 'Thanks! We will be in touch soon.' });
}
