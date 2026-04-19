import { CONTACT_LIMITS } from '../config'
import type { ContactFieldErrors, ContactFormValues } from '../types'
import { CONTACT_VALIDATION_MESSAGES } from './messages'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function normalize(value: string) {
  return value.trim()
}

export function validateContactValues(
  values: ContactFormValues,
): ContactFieldErrors {
  const errors: ContactFieldErrors = {}

  const fullName = normalize(values.fullName)
  const email = normalize(values.email)
  const subject = normalize(values.subject)
  const message = normalize(values.message)

  if (!fullName) {
    errors.fullName = CONTACT_VALIDATION_MESSAGES.fullNameRequired
  }

  if (!email) {
    errors.email = CONTACT_VALIDATION_MESSAGES.emailRequired
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = CONTACT_VALIDATION_MESSAGES.emailInvalid
  }

  if (!subject) {
    errors.subject = CONTACT_VALIDATION_MESSAGES.subjectRequired
  } else if (subject.length < CONTACT_LIMITS.subjectMin) {
    errors.subject = CONTACT_VALIDATION_MESSAGES.subjectMin
  } else if (subject.length > CONTACT_LIMITS.subjectMax) {
    errors.subject = CONTACT_VALIDATION_MESSAGES.subjectMax
  }

  if (!message) {
    errors.message = CONTACT_VALIDATION_MESSAGES.messageRequired
  } else if (message.length < CONTACT_LIMITS.messageMin) {
    errors.message = CONTACT_VALIDATION_MESSAGES.messageMin
  } else if (message.length > CONTACT_LIMITS.messageMax) {
    errors.message = CONTACT_VALIDATION_MESSAGES.messageMax
  }

  return errors
}
