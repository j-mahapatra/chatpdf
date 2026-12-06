'use client';

import { useState } from 'react';
import { ArrowUpRight, FileText, Sparkles } from 'lucide-react';
import Image from 'next/image';
import agentGuidePage from '../../public/what-is-an-agent.png';

const prompts = [
  {
    label: 'Summarize',
    question: 'What is an agent?',
    answer:
      'An agent is a system that can carry out a workflow on your behalf with a high degree of independence.',
  },
  {
    label: 'Find a detail',
    question: 'How does an agent use tools?',
    answer:
      'It chooses tools based on the current step, using them to gather information or take action within its guardrails.',
  },
  {
    label: 'Ask a follow-up',
    question: 'What happens if a step fails?',
    answer:
      'An agent can adjust its actions. If it can’t continue, it can stop the workflow and hand control back to you.',
  },
];

export default function HomePreview() {
  const [selected, setSelected] = useState(0);
  const { question, answer } = prompts[selected];

  return (
    <section
      id='example'
      aria-labelledby='example-heading'
      className='relative isolate scroll-mt-5 overflow-hidden rounded-[1.75rem] bg-slate-900 px-3 pb-5 pt-4 text-slate-50 sm:rounded-[2rem] sm:p-6 xl:p-8'
    >
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_100%,#3730a3,transparent_75%)]'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -bottom-64 -right-24 -z-10 size-[32rem] rounded-full border border-white/10 shadow-[0_0_0_38px_#ffffff0b,0_0_0_76px_#ffffff08,0_0_0_114px_#ffffff05]'
      />
      <h2
        id='example-heading'
        className='mb-3 flex items-center gap-2 px-1 text-sm font-medium text-slate-100 sm:mb-4'
      >
        <Sparkles size={15} className='text-indigo-200' aria-hidden='true' />
        Try an example
      </h2>

      <div className='overflow-hidden rounded-2xl border border-white/15 bg-slate-50 text-slate-900 shadow-xl shadow-slate-950/30'>
        <div className='flex items-center gap-2.5 border-b border-slate-200 bg-white px-3 py-3 sm:px-4'>
          <span className='grid size-8 shrink-0 place-items-center rounded-lg bg-indigo-50 text-indigo-700'>
            <FileText size={16} aria-hidden='true' />
          </span>
          <p className='min-w-0 flex-1 text-xs font-semibold sm:text-sm'>
            A practical guide to building agents.pdf
          </p>
          <a
            href='/what-is-an-agent.png'
            target='_blank'
            rel='noopener'
            aria-label='Open page 4 at full size in a new tab'
            className='grid size-8 shrink-0 place-items-center rounded-lg text-indigo-700 transition-colors hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-700'
          >
            <ArrowUpRight size={17} aria-hidden='true' />
          </a>
        </div>

        <div className='grid min-w-0 min-[480px]:grid-cols-2'>
          <div className='grid place-items-center border-b border-slate-200 bg-slate-100 p-3 min-[480px]:border-b-0 min-[480px]:border-r sm:p-4'>
            <Image
              src={agentGuidePage}
              alt='“What is an agent?” on page 4 of A practical guide to building agents'
              sizes='(max-width: 479px) 75vw, (max-width: 1023px) 40vw, 270px'
              loading='eager'
              fetchPriority='high'
              className='h-auto w-full max-w-72 rounded-sm border border-slate-200 shadow-sm'
            />
          </div>

          <div className='flex min-w-0 flex-col justify-center bg-white px-3 py-4 sm:px-4 sm:py-5'>
            <div
              aria-live='polite'
              aria-atomic='true'
              className='min-[480px]:min-h-[9.5rem]'
            >
              <p className='ml-auto w-fit max-w-full rounded-xl rounded-br-sm bg-indigo-50 px-3 py-2 text-sm font-medium leading-snug'>
                {question}
              </p>
              <div className='mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-slate-600'>
                <span className='grid size-6 shrink-0 place-items-center rounded-lg bg-indigo-100 text-indigo-800'>
                  <Sparkles size={13} aria-hidden='true' />
                </span>
                <p>{answer}</p>
              </div>
            </div>
            <div
              role='group'
              aria-label='Example questions'
              className='mt-4 flex flex-wrap gap-1.5 border-t border-slate-200 pt-3'
            >
              {prompts.map(({ label }, index) => (
                <button
                  key={label}
                  type='button'
                  onClick={() => setSelected(index)}
                  aria-pressed={selected === index}
                  className='inline-flex items-center gap-1 rounded-full border border-slate-200 px-2 py-1.5 text-[0.6875rem] font-semibold leading-tight text-slate-600 transition-colors hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 aria-pressed:border-indigo-300 aria-pressed:bg-indigo-100 aria-pressed:text-indigo-900'
                >
                  {label}
                  <ArrowUpRight size={11} aria-hidden='true' />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
