import FileUpload from '@/components/FileUpload';
import HomePreview from '@/components/HomePreview';
import ManageSubscription from '@/components/ManageSubscription';
import UploadLimitModal from '@/components/UploadLimitModal';
import { db } from '@/db';
import { chats } from '@/db/schema';
import { UserButton } from '@clerk/nextjs';
import { currentUser } from '@clerk/nextjs/server';
import { eq } from 'drizzle-orm';
import {
  ArrowRight,
  Files,
  ListChecks,
  MessageSquareText,
  Upload,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const steps = [
  {
    icon: Upload,
    title: 'Upload a PDF',
    description: 'Start with a report, a research paper, or your notes.',
  },
  {
    icon: MessageSquareText,
    title: 'Ask a question',
    description: 'Request a summary or ask about a specific detail.',
  },
  {
    icon: ListChecks,
    title: 'Keep exploring',
    description: 'Ask follow-up questions with the document beside you.',
  },
];

const primaryLink =
  'inline-flex items-center justify-center gap-2.5 rounded-full bg-indigo-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-700';

export default async function Home() {
  const user = await currentUser();

  const [firstChat] = user
    ? await db
        .select({ id: chats.id })
        .from(chats)
        .where(eq(chats.userId, user.id))
        .limit(1)
    : [];

  const pdfsUrl = firstChat ? `/chat/${firstChat.id}` : null;

  return (
    <div className='min-h-dvh bg-slate-50 text-slate-900'>
      <header className='mx-auto flex w-full max-w-[88rem] flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-10 lg:px-14'>
        <Link
          href='/'
          className='rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-700'
        >
          <Image
            src='/chatpdf-wordmark.svg'
            alt='ChatPDF'
            width={117}
            height={25}
            unoptimized
            className='h-auto w-[117px]'
          />
        </Link>

        {user ? (
          <nav
            aria-label='Account'
            className='flex flex-wrap items-center gap-3 sm:gap-5'
          >
            <ManageSubscription className='rounded-full border border-slate-200 bg-transparent text-xs text-slate-900 hover:bg-indigo-50 sm:text-sm [&_svg]:size-4' />
            <UserButton />
          </nav>
        ) : (
          <nav aria-label='Main' className='flex items-center gap-4 sm:gap-8'>
            <a
              href='#how-it-works'
              className='hidden text-sm font-medium text-slate-600 underline-offset-4 hover:underline sm:inline'
            >
              Explore
            </a>
            <Link
              href='/sign-in'
              className='rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold transition-colors hover:bg-indigo-50'
            >
              Sign in
            </Link>
          </nav>
        )}
      </header>

      <main className='mx-auto w-full max-w-[88rem] px-5 sm:px-10 lg:px-14'>
        <section className='grid items-center gap-10 pb-11 pt-8 sm:pt-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:pb-16 lg:pt-16 xl:gap-20'>
          <div className='max-w-xl'>
            {user && (
              <p className='mb-4 text-sm font-semibold text-slate-600'>
                {user.firstName
                  ? `Welcome back, ${user.firstName}`
                  : 'Welcome back'}
              </p>
            )}
            <h1 className='font-serif text-[clamp(3.1rem,7vw,7rem)] font-normal leading-[0.94] tracking-[-0.065em]'>
              Read less.
              <br />
              <em className='text-indigo-700'>Ask more.</em>
            </h1>
            <p className='mt-5 max-w-sm text-base leading-relaxed text-slate-600 sm:mt-7 sm:text-lg'>
              Chat with any PDF. Get the main ideas, find the details, and ask
              follow-up questions as you read.
            </p>

            {user ? (
              <div className='mt-7 max-w-[27rem]'>
                <FileUpload />
                <UploadLimitModal />
                {pdfsUrl && (
                  <Link
                    href={pdfsUrl}
                    className='mt-4 inline-flex items-center gap-2 rounded text-sm font-semibold text-indigo-700 underline-offset-4 hover:underline'
                  >
                    <Files size={16} aria-hidden='true' />
                    Your PDFs
                    <ArrowRight size={14} aria-hidden='true' />
                  </Link>
                )}
              </div>
            ) : (
              <div className='mt-7 flex flex-wrap items-center gap-x-5 gap-y-4 sm:mt-9'>
                <Link href='/sign-up' className={primaryLink}>
                  Get started
                  <ArrowRight size={17} aria-hidden='true' />
                </Link>
              </div>
            )}
          </div>

          <HomePreview />
        </section>

        <section
          id='how-it-works'
          aria-labelledby='how-it-works-heading'
          className='scroll-mt-6 border-t border-slate-200 py-10 sm:py-12'
        >
          <h2
            id='how-it-works-heading'
            className='mb-8 text-center font-serif text-4xl leading-tight tracking-[-0.045em] sm:mb-10 sm:text-5xl'
          >
            How it works
          </h2>
          <ol className='grid gap-6 sm:grid-cols-3 sm:gap-8'>
            {steps.map(({ icon: Icon, title, description }) => (
              <li key={title} className='flex items-start gap-3.5'>
                <span className='grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-700'>
                  <Icon size={18} aria-hidden='true' />
                </span>
                <div>
                  <h3 className='text-sm font-semibold'>{title}</h3>
                  <p className='mt-1 max-w-[16rem] text-sm leading-relaxed text-slate-600'>
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
