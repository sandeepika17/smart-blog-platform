import { Playfair_Display, DM_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
});

export const metadata = {
  title: 'SmartBlog — AI Powered Blogging',
  description: 'Write smarter with AI-powered blog generation and summarization',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${dmSans.variable}`} style={{
        backgroundColor: '#f5f3ff',
        minHeight: '100vh',
        fontFamily: "'DM Sans', sans-serif",
        color: '#2d1b69',
      }}>
        <Navbar />
        <main style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '32px 24px 80px',
        }}>
          {children}
        </main>
      </body>
    </html>
  );
}