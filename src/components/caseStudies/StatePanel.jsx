import React from 'react'

/**
 * One panel shape reused for the error and empty states so markup is not duplicated.
 */
export default function StatePanel ({
  tone = 'neutral',
  title,
  description,
  action
}) {
  const toneClasses =
    tone === 'error'
      ? 'border-rose-200 bg-rose-50 text-rose-900'
      : 'border-slate-200 bg-slate-50 text-slate-900'

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex flex-col items-center rounded-2xl border px-6 py-12 text-center ${toneClasses}`}
    >
      <h3 className='text-base font-semibold'>{title}</h3>
      {description && (
        <p className='mt-2 max-w-md text-sm opacity-80'>{description}</p>
      )}
      {action && <div className='mt-6'>{action}</div>}
    </div>
  )
}
