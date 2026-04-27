import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from 'sonner';
import { Web3Provider } from '@/components/web3/wagmi-provider';
import { HeliaProvider } from '@/components/p2p/helia-provider';

export const metadata: Metadata = {
  title: 'Viro',
  description: 'Social networking for the Web3 era',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="dark">
      <body suppressHydrationWarning className="bg-black text-white antialiased overflow-x-hidden">
        <Web3Provider>
          <HeliaProvider>
            <div className="flex flex-col min-h-screen items-center">
              <main className="w-full max-w-[480px] min-h-screen bg-black relative flex flex-col shadow-2xl">
                {children}
              </main>
            </div>
          </HeliaProvider>
        </Web3Provider>
        <Toaster position="top-center" expand={false} richColors theme="dark" />
      </body>
    </html>
  );
}
