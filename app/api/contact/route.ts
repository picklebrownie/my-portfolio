import { NextResponse } from 'next/server'
import { validateContact, type ContactPayload } from '@/lib/contact'
import { ContactSendError, sendContactEmail } from '@/lib/resend-contact'

export const runtime = 'nodejs'

const DIRECT_EMAIL_HINT =
  'Please email me directly at this.browniedev@gmail.com and I will reply soon.'

export async function POST(request: Request) {
  let body: Partial<ContactPayload>
  try {
    body = (await request.json()) as Partial<ContactPayload>
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body.' },
      { status: 400 }
    )
  }

  if (body.company) {
    return NextResponse.json({ ok: true })
  }

  const { data, errors } = validateContact(body)
  if (!data) {
    return NextResponse.json({ errors }, { status: 400 })
  }

  try {
    await sendContactEmail(data)
    return NextResponse.json({ ok: true })
  } catch (error) {
    if (error instanceof ContactSendError && error.code === 'missing-key') {
      return NextResponse.json(
        {
          error: `The contact form is not ready to send messages yet. ${DIRECT_EMAIL_HINT}`,
        },
        { status: 503 }
      )
    }

    if (error instanceof ContactSendError && error.code === 'invalid-key') {
      return NextResponse.json(
        {
          error: `The contact form could not send your message because email delivery is not configured correctly. ${DIRECT_EMAIL_HINT}`,
        },
        { status: 502 }
      )
    }

    return NextResponse.json(
      {
        error: `The message could not be sent. ${DIRECT_EMAIL_HINT}`,
      },
      { status: 502 }
    )
  }
}
