import './globals.css';
import { Anton, Inter } from 'next/font/google';
import { Providers } from './providers';
import { site } from '@/lib/site';

const display = Anton({ weight: '400', subsets: ['latin'], variable: '--font-display' });
const body = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  title: `${site.name} | Personal Training in ${site.locality}, ${site.city}`,
  description: `${site.name} in ${site.locality}, ${site.city}. Personal training in bodybuilding and weightlifting with head coach ${site.owner}. Membership from ₹${site.monthlyFee}/month.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
