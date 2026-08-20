import React from 'react'

function SkeletonCard () {
  return (
    <div className='rounded-2xl border border-slate-200 bg-white p-6'>
      <div className='flex items-center justify-between'>
        <div className='h-6 w-20 rounded-full bg-slate-200' />
        <div className='h-4 w-10 rounded bg-slate-200' />
      </div>
      <div className='mt-4 h-5 w-3/4 rounded bg-slate-200' />
      <div className='mt-4 space-y-2'>
        <div className='h-3 w-full rounded bg-slate-200' />
        <div className='h-3 w-11/12 rounded bg-slate-200' />
        <div className='h-3 w-2/3 rounded bg-slate-200' />
      </div>
    </div>
  )
}

export default function CaseStudiesSkeleton ({ count = 6 }) {
  return (
    <div
      aria-hidden='true'
      className='grid animate-pulse grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'
    >
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  )
}
