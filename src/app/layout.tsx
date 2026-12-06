import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';
import { ClerkProvider } from '@clerk/nextjs';
import { Toaster } from 'react-hot-toast';
import QueryProvider from '@/components/QueryProvider';
import { UploadLimitModalProvider } from '@/components/UploadLimitModalProvider';
import colors from 'tailwindcss/colors';

export const metadata: Metadata = {
  title: 'ChatPDF',
  description: 'Talk to PDFs with ChatPDF with the power of AI',
};

const inter = Inter({
  subsets: ['latin'],
});

const authCard = {
  elements: {
    rootBox: 'w-full max-w-[25rem]',
    cardBox:
      'w-full max-w-full rounded-2xl border border-slate-200 shadow-xl shadow-slate-900/10',
    card: 'w-full max-w-full',
    headerTitle: 'text-[1.65rem] tracking-tight',
    socialButtonsBlockButton: 'min-h-10',
    formFieldInput: 'min-h-10',
    formButtonPrimary: 'min-h-10 shadow-none',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className={`${inter.className} antialiased`}>
        <ClerkProvider
          appearance={{
            variables: {
              colorPrimary: colors.indigo[700],
              colorForeground: colors.slate[900],
              colorMutedForeground: colors.slate[600],
              colorRing: colors.indigo[700],
              borderRadius: '0.625rem',
            },
            signIn: authCard,
            signUp: authCard,
          }}
        >
          <QueryProvider>
            <UploadLimitModalProvider>
              <Toaster />
              {children}
            </UploadLimitModalProvider>
          </QueryProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
