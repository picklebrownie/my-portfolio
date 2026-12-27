'use client'

import { FormEvent, useMemo, useState } from 'react'
import {
  CONTACT_TOPICS,
  normalizeTopic,
  validateContact,
  type ContactFieldErrors,
} from '@/lib/contact'

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function ContactForm({ topic }: { topic?: string }) {
  const initialTopic = useMemo(() => normalizeTopic(topic), [topic])
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<ContactFieldErrors>({})
  const [formError, setFormError] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const payload = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      topic: String(formData.get('topic') ?? ''),
      message: String(formData.get('message') ?? ''),
      company: String(formData.get('company') ?? ''),
    }

    const result = validateContact(payload)
    setErrors(result.errors)
    setFormError('')
    if (!result.data) {
      setStatus('idle')
      return
    }

    setStatus('loading')
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 15000)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.data),
        signal: controller.signal,
      })
      const body = (await response.json()) as {
        ok?: boolean
        error?: string
        errors?: ContactFieldErrors
      }
      if (!response.ok) {
        setErrors(body.errors ?? {})
        setFormError(
          body.error ??
            'The message could not be sent. Please email me directly at this.browniedev@gmail.com and I will reply soon.'
        )
        setStatus('error')
        return
      }

      form.reset()
      setStatus('success')
    } catch {
      setFormError(
        'The message could not be sent. Please email me directly at this.browniedev@gmail.com and I will reply soon.'
      )
      setStatus('error')
    } finally {
      window.clearTimeout(timeout)
    }
  }

  return (
    <form
      className="relative flex flex-col gap-5"
      onSubmit={onSubmit}
      noValidate
    >
      <div
        className="absolute -left-2500 size-0 overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label
          htmlFor="name"
          className="mb-1 block font-antic text-sm text-purple-950"
        >
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className="w-full rounded-xl border border-purple-200 bg-white px-4 py-3 font-antic text-slate-900"
        />
        {errors.name ? (
          <p id="name-error" className="mt-1 text-sm text-pink-800">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-1 block font-antic text-sm text-purple-950"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className="w-full rounded-xl border border-purple-200 bg-white px-4 py-3 font-antic text-slate-900"
        />
        {errors.email ? (
          <p id="email-error" className="mt-1 text-sm text-pink-800">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="topic"
          className="mb-1 block font-antic text-sm text-purple-950"
        >
          Topic <span className="text-slate-600">(optional)</span>
        </label>
        <select
          id="topic"
          name="topic"
          defaultValue={initialTopic}
          className="w-full rounded-xl border border-purple-200 bg-white px-4 py-3 font-antic text-slate-900"
        >
          {CONTACT_TOPICS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1 block font-antic text-sm text-purple-950"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className="w-full rounded-xl border border-purple-200 bg-white px-4 py-3 font-antic text-slate-900"
        />
        {errors.message ? (
          <p id="message-error" className="mt-1 text-sm text-pink-800">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="cta-button button-purple font-caveat text-2xl text-white disabled:opacity-70"
      >
        {status === 'loading' ? 'sending…' : 'send message'}
      </button>

      <div aria-live="polite" className="min-h-6 font-antic text-sm">
        {status === 'success' ? (
          <p className="text-teal-800">
            Thank you. Your message is on its way, and I will reply soon.
          </p>
        ) : null}
        {status === 'error' ? (
          <p className="text-pink-800">{formError}</p>
        ) : null}
      </div>
    </form>
  )
}
