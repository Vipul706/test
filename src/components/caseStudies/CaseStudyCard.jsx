import React from 'react'

export default function CaseStudyCard ({ title, category, summary, year }) {
  return (
    <article className='flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md'>
      <div className='flex items-center justify-between gap-3'>
        <span className='rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700'>
          {category}
        </span>
        <span className='text-xs font-medium text-slate-400'>{year}</span>
      </div>

      <h3 className='mt-4 text-lg font-semibold text-slate-900'>{title}</h3>
      <p className='mt-2 text-sm leading-relaxed text-slate-600'>{summary}</p>
    </article>
  )
}
