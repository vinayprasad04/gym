import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Invoice from '@/lib/models/Invoice';
import Alert from '@/lib/models/Alert';
import { sendEmail, getReminderEmailTemplate } from '@/lib/email';
import { sendTelegramMessage, getExpiryTelegramMessage } from '@/lib/telegram';
import dayjs from 'dayjs';

// Run on every request; never pre-render this route at build time.
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();

    const today = dayjs().startOf('day');
    const expireDates = [0, 1, 2, 7]; // days from today

    let totalReminders = 0;

    for (const days of expireDates) {
      const targetDate = today.add(days, 'day');
      const nextDay = targetDate.add(1, 'day');

      const expiringInvoices = await Invoice.find({
        status: 'paid',
        expiresAt: {
          $gte: targetDate.toDate(),
          $lt: nextDay.toDate()
        }
      }).populate('userId').populate('planId');

      for (const invoice of expiringInvoices) {
        // Check if we already sent a reminder for this invoice today
        const existingAlert = await Alert.findOne({
          invoiceId: invoice._id,
          type: `expiry_${days}d`,
          createdAt: {
            $gte: today.toDate()
          }
        });

        if (!existingAlert) {
          // Create alert record
          const alert = new Alert({
            invoiceId: invoice._id,
            userId: invoice.userId._id,
            type: `expiry_${days}d`,
            message: `Membership expires in ${days} day(s)`,
            status: 'pending'
          });

          try {
            // Send email reminder
            const emailTemplate = getReminderEmailTemplate(
              invoice.userId,
              invoice,
              invoice.planId,
              days
            );

            const emailSent = await sendEmail(
              invoice.userId.email,
              'Gym Membership Expiry Reminder',
              emailTemplate
            );

            // Send telegram notification to admin
            const telegramMessage = getExpiryTelegramMessage(
              invoice.userId,
              invoice,
              invoice.planId,
              days
            );

            const telegramSent = await sendTelegramMessage(telegramMessage);

            alert.status = (emailSent || telegramSent) ? 'sent' : 'failed';
            await alert.save();

            totalReminders++;
          } catch (error) {
            console.error('Error sending reminder:', error);
            alert.status = 'failed';
            await alert.save();
          }
        }
      }
    }

    // Update expired invoices
    const expiredCount = await Invoice.updateMany(
      {
        status: 'paid',
        expiresAt: { $lt: today.toDate() }
      },
      { status: 'expired' }
    );

    return NextResponse.json({
      message: 'Cron job completed successfully',
      reminders: totalReminders,
      expired: expiredCount.modifiedCount
    });
  } catch (error) {
    console.error('Cron job error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}