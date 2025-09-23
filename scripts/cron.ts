import cron from 'node-cron';
import { connectDB } from '../lib/mongodb';
import Invoice from '../lib/models/Invoice';
import Alert from '../lib/models/Alert';
import { sendEmail, getReminderEmailTemplate } from '../lib/email';
import { sendTelegramMessage, getExpiryTelegramMessage } from '../lib/telegram';
import dayjs from 'dayjs';

async function runExpiryCheck() {
  try {
    console.log('Running expiry check...');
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

      console.log(`Found ${expiringInvoices.length} invoices expiring in ${days} day(s)`);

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
            console.log(`Sent reminder for ${invoice.userId.name} (expires in ${days} days)`);
          } catch (error) {
            console.error('Error sending reminder:', error);
            alert.status = 'failed';
            await alert.save();
          }
        }
      }
    }

    // Update expired invoices
    const expiredResult = await Invoice.updateMany(
      {
        status: 'paid',
        expiresAt: { $lt: today.toDate() }
      },
      { status: 'expired' }
    );

    console.log(`Updated ${expiredResult.modifiedCount} expired invoices`);
    console.log(`Sent ${totalReminders} reminders`);
  } catch (error) {
    console.error('Cron job error:', error);
  }
}

// If running as standalone script
if (require.main === module) {
  console.log('Running one-time expiry check...');
  runExpiryCheck().then(() => {
    console.log('Expiry check completed');
    process.exit(0);
  });
} else {
  // If imported as module, set up cron job
  console.log('Setting up cron job for daily expiry checks...');

  // Run every day at 9:00 AM
  cron.schedule('0 9 * * *', runExpiryCheck);

  console.log('Cron job scheduled for 9:00 AM daily');
}

export { runExpiryCheck };