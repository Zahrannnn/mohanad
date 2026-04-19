export const CONTACT_LIMITS = {
  subjectMin: 3,
  subjectMax: 120,
  messageMin: 10,
  messageMax: 2000,
} as const

export const CONTACT_ENV = {
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
} as const

export const CONTACT_COPY = {
  success: 'Your inquiry was sent successfully. Our team will reach out soon.',
  genericError:
    'We could not send your inquiry right now. Please try again or use the fallback contact option.',
  submitButton: 'Send Inquiry',
  submittingButton: 'Sending…',
} as const
