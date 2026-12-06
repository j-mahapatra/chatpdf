import { SignIn } from '@clerk/nextjs';
import { ArrowLeft, FileText, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function Page() {
  return (
    <main className='grid min-h-dvh bg-[#faf9f5] text-[#192720] [font-family:var(--font-inter),sans-serif] lg:grid-cols-2'>
      <section className='relative isolate flex flex-col overflow-hidden bg-[#142d24] px-6 py-6 text-[#f4f1e7] sm:px-10 lg:min-h-dvh lg:px-[clamp(2.5rem,5vw,6rem)] lg:py-10'>
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_100%,#2c4937,transparent_70%)]'
        />
        <div
          aria-hidden='true'
          className='pointer-events-none absolute -bottom-36 -right-32 -z-10 h-[32rem] w-[32rem] rounded-full border border-white/10 shadow-[0_0_0_44px_#ffffff0b,0_0_0_88px_#ffffff08,0_0_0_132px_#ffffff05]'
        />
        <Link
          href='/'
          className='flex w-fit items-center gap-3 text-lg font-semibold tracking-tight'
        >
          <span className='grid h-9 w-9 place-items-center rounded-xl bg-[#dcecac] text-[#142d24]'>
            <FileText size={19} aria-hidden='true' />
          </span>
          ChatPDF
        </Link>

        <div className='hidden flex-1 flex-col justify-center py-14 lg:flex'>
          <p className='font-serif text-[clamp(3.25rem,5.05vw,6rem)] leading-[0.92] tracking-[-0.065em]'>
            Your PDFs,
            <br />
            <em className='font-normal text-[#dcecac]'>in conversation.</em>
          </p>
          <p className='mt-6 max-w-sm text-base leading-relaxed text-[#d0d9cb]'>
            Ask a question, get a summary, or find the detail you need in a long
            document.
          </p>

          <figure className='mt-9 max-w-md rounded-2xl border border-white/15 bg-[#1a342a] p-4 shadow-[0_20px_45px_-24px_#071710] sm:p-5'>
            <figcaption className='flex items-center gap-2.5 border-b border-white/15 pb-3 text-xs font-medium text-[#d0d9cb]'>
              <FileText
                size={15}
                className='text-[#dcecac]'
                aria-hidden='true'
              />
              Example · Urban tree canopy report.pdf
            </figcaption>
            <p className='ml-auto mt-4 w-fit rounded-xl rounded-br-sm bg-[#314a3d] px-3 py-2 text-sm'>
              What did the report find?
            </p>
            <div className='mt-4 flex items-start gap-2.5 text-sm leading-relaxed'>
              <span className='grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#dcecac] text-[#142d24]'>
                <Sparkles size={15} aria-hidden='true' />
              </span>
              <p>
                The areas with the most tree cover had the lowest afternoon
                temperatures.
              </p>
            </div>
          </figure>
        </div>
      </section>

      <section
        aria-label='Sign in'
        className='relative flex flex-1 flex-col items-center px-4 pb-10 pt-6 sm:px-8 lg:justify-center lg:py-24'
      >
        <Link
          href='/'
          className='mb-8 flex items-center gap-2 self-start rounded text-sm font-medium text-[#43594d] underline-offset-4 hover:underline lg:absolute lg:left-10 lg:top-12 lg:mb-0'
        >
          <ArrowLeft size={16} aria-hidden='true' />
          Back to home
        </Link>
        <SignIn
          appearance={{
            variables: {
              colorPrimary: '#23533f',
              colorForeground: '#192720',
              colorMutedForeground: '#546359',
              colorBackground: '#ffffff',
              colorInput: '#ffffff',
              colorInputForeground: '#192720',
              borderRadius: '0.625rem',
              fontFamily: 'var(--font-inter), sans-serif',
            },
            elements: {
              rootBox: 'w-full max-w-[25rem]',
              cardBox:
                'w-full max-w-full border border-[#e5e7de] rounded-2xl shadow-[0_24px_64px_-38px_#45665266]',
              card: 'w-full max-w-full',
              headerTitle: 'text-[1.65rem] tracking-tight',
              socialButtonsBlockButton: 'min-h-10',
              formFieldInput: 'min-h-10',
              formButtonPrimary: 'min-h-10 shadow-none',
            },
          }}
        />
      </section>
    </main>
  );
}
