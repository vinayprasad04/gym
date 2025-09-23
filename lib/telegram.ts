import { Telegraf } from 'telegraf';

let bot: Telegraf | null = null;

if (process.env.TELEGRAM_BOT_TOKEN) {
  bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);
}

export async function sendTelegramMessage(message: string) {
  if (!bot || !process.env.TELEGRAM_ADMIN_CHAT_ID) {
    console.log('Telegram bot not configured, skipping message');
    return false;
  }

  try {
    await bot.telegram.sendMessage(process.env.TELEGRAM_ADMIN_CHAT_ID, message);
    return true;
  } catch (error) {
    console.error('Telegram send error:', error);
    return false;
  }
}

export function getExpiryTelegramMessage(user: any, invoice: any, plan: any, daysLeft: number) {
  return `🚨 *Membership Expiry Alert*

*Member:* ${user.name}
*Phone:* ${user.phone}
*Plan:* ${plan.name}
*Expires in:* ${daysLeft} day(s)
*Expiry Date:* ${new Date(invoice.expiresAt).toLocaleDateString()}

Please contact the member for renewal.`;
}