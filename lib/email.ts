import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendEmail(to: string, subject: string, html: string) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER) {
    console.log('SMTP not configured, skipping email');
    return false;
  }

  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject,
      html,
    });
    return true;
  } catch (error) {
    console.error('Email send error:', error);
    return false;
  }
}

export function getInvoiceEmailTemplate(invoice: any, user: any, plan: any) {
  return `
    <h2>Gym Membership Invoice</h2>
    <p>Dear ${user.name},</p>
    <p>Thank you for choosing our gym membership. Here are your invoice details:</p>

    <div style="border: 1px solid #ddd; padding: 20px; margin: 20px 0;">
      <h3>Invoice #${invoice.invoiceId}</h3>
      <p><strong>Plan:</strong> ${plan.name}</p>
      <p><strong>Duration:</strong> ${plan.durationInDays} days</p>
      <p><strong>Amount:</strong> ₹${invoice.price}</p>
      <p><strong>Status:</strong> ${invoice.status}</p>
      <p><strong>Created:</strong> ${new Date(invoice.createdAt).toLocaleDateString()}</p>
    </div>

    <p>To complete your payment, please visit: <a href="${process.env.SITE_URL}/pay/confirm?invoice=${invoice.invoiceId}&method=offline">Payment Confirmation</a></p>

    <p>Thank you for choosing our gym!</p>
  `;
}

export function getReminderEmailTemplate(user: any, invoice: any, plan: any, daysLeft: number) {
  return `
    <h2>Membership Expiry Reminder</h2>
    <p>Dear ${user.name},</p>
    <p>Your gym membership will expire in ${daysLeft} day(s).</p>

    <div style="border: 1px solid #ddd; padding: 20px; margin: 20px 0;">
      <h3>Membership Details</h3>
      <p><strong>Plan:</strong> ${plan.name}</p>
      <p><strong>Expires:</strong> ${new Date(invoice.expiresAt).toLocaleDateString()}</p>
    </div>

    <p>To renew your membership, please visit our gym or contact us.</p>
    <p>Thank you for being a valued member!</p>
  `;
}