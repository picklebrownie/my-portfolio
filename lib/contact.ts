export const CONTACT_TOPICS = [
  'General inquiry',
  'Refactor Legacy PHP',
  'Build a Web Application',
  'Create an API',
] as const

export type ContactTopic = (typeof CONTACT_TOPICS)[number]

export type ContactPayload = {
  name: string
  email: string
  topic: string
  message: string
  company: string
}

export type ContactFieldErrors = Partial<
  Record<'name' | 'email' | 'topic' | 'message', string>
>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function normalizeTopic(value: string | undefined): ContactTopic {
  if (!value) return 'General inquiry'
  const match = CONTACT_TOPICS.find(
    (topic) => topic.toLowerCase() === value.trim().toLowerCase()
  )
  return match ?? 'General inquiry'
}

export function validateContact(input: Partial<ContactPayload>): {
  data?: ContactPayload
  errors: ContactFieldErrors
} {
  const name = input.name?.trim() ?? ''
  const email = input.email?.trim() ?? ''
  const topic = input.topic?.trim() || 'General inquiry'
  const message = input.message?.trim() ?? ''
  const company = input.company?.trim() ?? ''
  const errors: ContactFieldErrors = {}

  if (name.length < 2 || name.length > 80) {
    errors.name = 'Please enter your name (2–80 characters).'
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 120) {
    errors.email = 'Please enter a valid email address.'
  }
  if (topic.length > 120) {
    errors.topic = 'Please keep the topic under 120 characters.'
  }
  if (message.length < 10 || message.length > 4000) {
    errors.message = 'Please enter a message of at least 10 characters.'
  }

  if (Object.keys(errors).length > 0) {
    return { errors }
  }

  return {
    errors,
    data: { name, email, topic, message, company },
  }
}
