import type { ContactPayload } from '@/lib/contact'
import { CONTACT_EMAIL } from '@/utils/site'

export const DEFAULT_CONTACT_FROM = 'Portfolio Contact <onboarding@resend.dev>'

export class ContactSendError extends Error {
  readonly code: 'missing-key' | 'invalid-key' | 'send-failed'

  constructor(code: ContactSendError['code'], message: string) {
    super(message)
    this.name = 'ContactSendError'
    this.code = code
  }
}

export function contactFromAddress(
  from = process.env.CONTACT_FROM_EMAIL
): string {
  return from?.trim() || DEFAULT_CONTACT_FROM
}

export async function sendContactEmail(
  data: ContactPayload,
  options: {
    apiKey?: string
    from?: string
    fetchImpl?: typeof fetch
  } = {}
) {
  const apiKey = options.apiKey ?? process.env.RESEND_API_KEY
  if (!apiKey) {
    throw new ContactSendError(
      'missing-key',
      'RESEND_API_KEY is not configured.'
    )
  }

  const fetchImpl = options.fetchImpl ?? fetch
  const response = await fetchImpl('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: contactFromAddress(options.from),
      to: [CONTACT_EMAIL],
      reply_to: data.email,
      subject: `[Portfolio] ${data.topic}: ${data.name}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\nTopic: ${data.topic}\n\n${data.message}`,
    }),
  })

  if (response.status === 401 || response.status === 403) {
    throw new ContactSendError('invalid-key', 'Resend rejected the API key.')
  }

  if (!response.ok) {
    throw new ContactSendError('send-failed', 'Resend request failed.')
  }
}
