import { useMemo, useState } from 'react'
import { CONTACT_COPY } from '../config'
import { mapDeliveryError } from '../lib/mapDeliveryError'
import { sendInquiry } from '../lib/sendInquiry'
import {
  INITIAL_CONTACT_VALUES,
  type ContactField,
  type ContactFieldErrors,
  type ContactFormValues,
  type ContactSubmitFeedback,
} from '../types'
import { validateContactValues } from '../validation/validators'

const EMPTY_FEEDBACK: ContactSubmitFeedback = {
  state: 'idle',
  message: '',
}

export function useContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_CONTACT_VALUES)
  const [errors, setErrors] = useState<ContactFieldErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<ContactSubmitFeedback>(EMPTY_FEEDBACK)

  const canSubmit = useMemo(() => !isSubmitting, [isSubmitting])

  function updateField(field: ContactField, value: string) {
    setValues((current) => ({
      ...current,
      [field]: value,
    }))
    setErrors((current) => ({
      ...current,
      [field]: undefined,
    }))
    setFeedback((current) => (current.state === 'idle' ? current : EMPTY_FEEDBACK))
  }

  function resetForm() {
    setValues(INITIAL_CONTACT_VALUES)
    setErrors({})
    setFeedback(EMPTY_FEEDBACK)
  }

  async function submitForm() {
    if (isSubmitting) {
      return
    }

    const nextErrors = validateContactValues(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setFeedback({
        state: 'error',
        message: 'Please fix the highlighted fields before sending.',
      })
      return
    }

    setIsSubmitting(true)
    setFeedback(EMPTY_FEEDBACK)

    try {
      const result = await sendInquiry(values)
      setFeedback({
        state: 'success',
        message: CONTACT_COPY.success,
        inquiryReference: result.inquiryReference,
      })
      setErrors({})
    } catch (error) {
      setFeedback({
        state: 'error',
        message: mapDeliveryError(error),
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    values,
    errors,
    feedback,
    isSubmitting,
    canSubmit,
    updateField,
    resetForm,
    submitForm,
  }
}
