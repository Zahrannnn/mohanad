import emailjs from '@emailjs/browser'
import { CONTACT_ENV } from '../config'
import type { ContactFormValues, ContactSubmissionResult } from '../types'

function createInquiryReference() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `inq-${Date.now()}`
}

function assertContactEnv() {
  const missing = Object.entries(CONTACT_ENV)
    .filter(([, value]) => !value)
    .map(([name]) => name)

  if (missing.length > 0) {
    throw new Error('config_missing')
  }
}

export async function sendInquiry(
  values: ContactFormValues,
): Promise<ContactSubmissionResult> {
  assertContactEnv()

  await emailjs.send(
    CONTACT_ENV.serviceId,
    CONTACT_ENV.templateId,
    {
      full_name: values.fullName,
      email: values.email,
      subject: values.subject,
      message: values.message,
      submitted_at: new Date().toISOString(),
    },
    {
      publicKey: CONTACT_ENV.publicKey,
    },
  )

  return {
    inquiryReference: createInquiryReference(),
  }
}
