export interface ContactFormValues {
  fullName: string
  email: string
  subject: string
  message: string
}

export type ContactField = keyof ContactFormValues

export type ContactFieldErrors = Partial<Record<ContactField, string>>

export type SubmissionState = 'idle' | 'success' | 'error'

export interface ContactSubmissionResult {
  inquiryReference: string
}

export interface ContactSubmitFeedback {
  state: SubmissionState
  message: string
  inquiryReference?: string
}

export interface DeliveryErrorContext {
  reason?: string
}

export const INITIAL_CONTACT_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
}
