import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

export function generateInvoiceId(): string {
  return `INV-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString()}`;
}

export function formatDate(date: Date | string): string {
  return dayjs(date).format('MMM DD, YYYY');
}

export function formatRelativeTime(date: Date | string): string {
  return dayjs(date).fromNow();
}

export function addDays(date: Date, days: number): Date {
  return dayjs(date).add(days, 'day').toDate();
}

export function isExpiringSoon(expiresAt: Date, days: number = 7): boolean {
  return dayjs(expiresAt).diff(dayjs(), 'day') <= days;
}

export function validatePhone(phone: string): boolean {
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(phone);
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}