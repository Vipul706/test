import React, { useState } from 'react'

const EMPTY_FORM = { name: '', email: '', message: '' }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate (values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Enter your name'
  }

  if (!values.email.trim()) {
    errors.email = 'Enter your email address'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Enter a valid email address, like name@company.com'
  }

  if (!values.message.trim()) {
    errors.message = 'Tell us what you need'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Add a little more detail (10 characters minimum)'
  }

  return errors
}

const fieldClasses = hasError =>
  [
    'min-h-[44px] w-full rounded-xl border px-4 py-3 text-sm text-slate-900 transition',
    'placeholder:text-slate-400 focus:outline-none focus:ring-2',
    hasError
      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/30'
      : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/30'
  ].join(' ')

export default function ContactUs () {
  const [values, setValues] = useState(EMPTY_FORM)
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSent, setIsSent] = useState(false)

  const errors = validate(values)
  const isValid = Object.keys(errors).length === 0
  const showError = field => Boolean(touched[field] && errors[field])

  const handleChange = event => {
    const { name, value } = event.target
    setValues(current => ({ ...current, [name]: value }))
    setIsSent(false)
  }

  const handleBlur = event => {
    const { name } = event.target
    setTouched(current => ({ ...current, [name]: true }))
  }

  const handleSubmit = async event => {
    event.preventDefault()
    setTouched({ name: true, email: true, message: true })
    if (!isValid) return

    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 600))
    setIsSubmitting(false)
    setIsSent(true)
    setValues(EMPTY_FORM)
    setTouched({})
  }

  return (
    <section
      id='contact'
      className='w-full bg-slate-50 py-16 sm:py-20'
      aria-labelledby='contact-heading'
    >
      <div className='mx-auto w-full max-w-2xl px-4 sm:px-6 lg:px-8'>
        <header className='text-center'>
          <h2
            id='contact-heading'
            className='text-3xl font-bold text-slate-900 sm:text-4xl'
          >
            Contact Us
          </h2>
          <p className='mt-3 text-base text-slate-600'>
            Tell us about the project and we will reply within one business day.
          </p>
        </header>

        <form onSubmit={handleSubmit} noValidate className='mt-10 space-y-5'>
          <div>
            <label
              htmlFor='name'
              className='block text-sm font-medium text-slate-700'
            >
              Name
            </label>
            <input
              id='name'
              name='name'
              type='text'
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={showError('name')}
              aria-describedby={showError('name') ? 'name-error' : undefined}
              placeholder='Jordan Reyes'
              className={`mt-1.5 ${fieldClasses(showError('name'))}`}
            />
            {showError('name') && (
              <p id='name-error' className='mt-1.5 text-sm text-rose-600'>
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor='email'
              className='block text-sm font-medium text-slate-700'
            >
              Email
            </label>
            <input
              id='email'
              name='email'
              type='email'
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={showError('email')}
              aria-describedby={showError('email') ? 'email-error' : undefined}
              placeholder='jordan@company.com'
              className={`mt-1.5 ${fieldClasses(showError('email'))}`}
            />
            {showError('email') && (
              <p id='email-error' className='mt-1.5 text-sm text-rose-600'>
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor='message'
              className='block text-sm font-medium text-slate-700'
            >
              Message
            </label>
            <textarea
              id='message'
              name='message'
              rows={5}
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={showError('message')}
              aria-describedby={
                showError('message') ? 'message-error' : undefined
              }
              placeholder='What are you building, and what is the deadline?'
              className={`mt-1.5 ${fieldClasses(showError('message'))}`}
            />
            {showError('message') && (
              <p id='message-error' className='mt-1.5 text-sm text-rose-600'>
                {errors.message}
              </p>
            )}
          </div>

          <button
            type='submit'
            disabled={!isValid || isSubmitting}
            className='min-h-[48px] w-full rounded-full bg-indigo-600 px-6 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300'
          >
            {isSubmitting ? 'Sending...' : 'Send message'}
          </button>

          {isSent && (
            <p
              role='status'
              className='rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800'
            >
              Message sent. We will be in touch shortly.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
