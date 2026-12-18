'use client'

// Hooks
import { useEffect, useId, useState } from 'react'

// Utils
import { sendEmail } from '@/utils/fetchUtils/EmailFetchUtils'

// ----------------------------------------------------------------------

type Topic = 'question' | 'partnership'
type Status = 'idle' | 'sending' | 'sent' | 'error'

const TOPICS: { value: Topic; label: string }[] = [
  { value: 'question', label: 'A question' },
  { value: 'partnership', label: 'Partnership & sponsorship' },
]

const CONTACT_EMAIL = 'contact@cosyjetsessions.com'

const EMPTY = { name: '', email: '', company: '', message: '' }

export default function ContactForm() {
  const [topic, setTopic] = useState<Topic>('question')
  const [data, setData] = useState(EMPTY)
  const [errors, setErrors] = useState<Partial<typeof EMPTY>>({})
  const [status, setStatus] = useState<Status>('idle')

  // Old links (/contact/partnership) land here with ?topic=partnership
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('topic')
    if (param === 'partnership') setTopic('partnership')
  }, [])

  const update = (field: keyof typeof EMPTY) => e => {
    setData({ ...data, [field]: e.target.value })
    if (errors[field]) setErrors({ ...errors, [field]: undefined })
  }

  const validate = () => {
    const next: Partial<typeof EMPTY> = {}
    if (!data.name.trim()) next.name = 'Tell us your name.'
    if (!/^\S+@\S+\.\S+$/.test(data.email.trim()))
      next.email = 'We need a valid email to reply to you.'
    if (data.message.trim().length < 10)
      next.message = 'Write a few more words so we can help.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('sending')
    try {
      const res = await sendEmail({ type: topic, ...data })
      if (!res.ok) throw new Error(`Status ${res.status}`)
      setStatus('sent')
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="contact-sent" role="status">
        <span className="contact-sent__glow" aria-hidden />
        <h2 className="font-title text-cjsWhite text-[2rem] leading-tight">
          Thank you, {data.name.split(' ')[0]}.
        </h2>
        <p className="mt-3 text-cjsWhite/75 font-main text-md max-w-sm">
          Your message is on its way. We&apos;ll reply to{' '}
          <span className="text-cjsWhite">{data.email}</span> as soon as we
          can.
        </p>
        <button
          type="button"
          className="contact-btn contact-btn--ghost mt-8"
          onClick={() => {
            setData(EMPTY)
            setStatus('idle')
          }}
        >
          Write another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="contact-form">
      <fieldset className="mb-5">
        <legend className="sr-only">What is it about?</legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map(t => (
            <label key={t.value} className="contact-chip">
              <input
                type="radio"
                name="topic"
                value={t.value}
                checked={topic === t.value}
                onChange={() => setTopic(t.value)}
              />
              <span>{t.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:gap-5 sm:grid-cols-2">
        <Field
          label="Your name"
          error={errors.name}
          input={props => (
            <input
              {...props}
              type="text"
              autoComplete="name"
              value={data.name}
              onChange={update('name')}
            />
          )}
        />
        <Field
          label="Your email"
          error={errors.email}
          input={props => (
            <input
              {...props}
              type="email"
              autoComplete="email"
              value={data.email}
              onChange={update('email')}
            />
          )}
        />
      </div>

      {topic === 'partnership' && (
        <div className="mt-4">
          <Field
            label="Brand or company"
            optional
            input={props => (
              <input
                {...props}
                type="text"
                autoComplete="organization"
                value={data.company}
                onChange={update('company')}
              />
            )}
          />
        </div>
      )}

      <div className="mt-4">
        <Field
          label="Your message"
          error={errors.message}
          input={props => (
            <textarea
              {...props}
              rows={topic === 'partnership' ? 3 : 4}
              placeholder={
                topic === 'partnership'
                  ? 'Tell us about your brand and what you have in mind'
                  : 'Ask us anything'
              }
              value={data.message}
              onChange={update('message')}
            />
          )}
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-4 text-sm text-[#f3b58f] font-main">
          Your message couldn&apos;t be sent. Try again, or write to us at{' '}
          <a className="contact-link" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      )}

      <div className="mt-6 flex flex-col-reverse sm:flex-row sm:items-center gap-5 sm:justify-between">
        <p className="text-sm text-cjsWhite/60 font-main">
          Prefer email?{' '}
          <a className="contact-link" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
        <button
          type="submit"
          className="contact-btn"
          disabled={status === 'sending'}
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
    </form>
  )
}

// ----------------------------------------------------------------------

type FieldProps = {
  label: string
  error?: string
  optional?: boolean
  input: (props: {
    id: string
    name: string
    className: string
    'aria-invalid': boolean
    'aria-describedby'?: string
  }) => React.ReactNode
}

function Field({ label, error, optional, input }: FieldProps) {
  const id = useId()
  const errorId = `${id}-error`
  return (
    <div>
      <label htmlFor={id} className="contact-label">
        {label}
        {optional && <span className="text-cjsWhite/45"> (optional)</span>}
      </label>
      {input({
        id,
        name: label,
        className: 'contact-input',
        'aria-invalid': !!error,
        'aria-describedby': error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-[#f3b58f] font-main">
          {error}
        </p>
      )}
    </div>
  )
}
