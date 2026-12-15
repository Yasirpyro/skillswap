import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/components/store';

export const metadata: Metadata = { title: 'SkillSwap — Your skills are your currency', description: 'Teach what you know. Learn what you need. A student skill exchange.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StoreProvider>{children}</StoreProvider></body></html>;
}
