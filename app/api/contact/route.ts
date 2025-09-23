import { NextRequest, NextResponse } from 'next/server';
import { sendEmail } from '@/lib/email';
import { validateEmail } from '@/lib/utils';

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (!validateEmail(email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
    }

    const emailTemplate = `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, '<br>')}</p>
    `;

    const success = await sendEmail(
      process.env.SMTP_USER || 'admin@gym.local',
      'New Contact Form Submission',
      emailTemplate
    );

    if (success) {
      return NextResponse.json({ message: 'Message sent successfully' });
    } else {
      return NextResponse.json({ message: 'Message received (email not configured)' });
    }
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}