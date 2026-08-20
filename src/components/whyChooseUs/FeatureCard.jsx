import React from 'react'

export default function FeatureCard ({ title, desc, isActive, onSelect }) {
  return (
    <button
      type='button'
      aria-pressed={isActive}
      onClick={onSelect}
      className={[
        'flex h-full flex-col rounded-2xl border p-6 text-left transition duration-200',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
        isActive
          ? 'border-indigo-500 bg-indigo-50 shadow-md'
          : 'border-slate-200 bg-white hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md'
      ].join(' ')}
    >
      <h3
        className={`text-lg font-semibold ${
          isActive ? 'text-indigo-700' : 'text-slate-900'
        }`}
      >
        {title}
      </h3>
      <p className='mt-2 text-sm leading-relaxed text-slate-600'>{desc}</p>
    </button>
  )
}
