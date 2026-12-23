import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-ink text-bone">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
