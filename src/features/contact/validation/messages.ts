import { CONTACT_LIMITS } from '../config'

export const CONTACT_VALIDATION_MESSAGES = {
  fullNameRequired: 'Please enter your full name.',
  emailRequired: 'Please enter your email address.',
  emailInvalid: 'Please enter a valid email address.',
  subjectRequired: 'Please enter a subject.',
  subjectMin: `Subject must be at least ${CONTACT_LIMITS.subjectMin} characters.`,
  subjectMax: `Subject must be at most ${CONTACT_LIMITS.subjectMax} characters.`,
  messageRequired: 'Please enter your message.',
  messageMin: `Message must be at least ${CONTACT_LIMITS.messageMin} characters.`,
  messageMax: `Message must be at most ${CONTACT_LIMITS.messageMax} characters.`,
} as const
