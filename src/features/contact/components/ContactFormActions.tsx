import { CONTACT_COPY } from '../config'

interface ContactFormActionsProps {
  isSubmitting: boolean
  canSubmit: boolean
}

export function ContactFormActions({
  isSubmitting,
  canSubmit,
}: ContactFormActionsProps) {
  return (
    <div className="contact-actions">
      <button type="submit" className="btn btn-primary" disabled={!canSubmit}>
        {isSubmitting ? CONTACT_COPY.submittingButton : CONTACT_COPY.submitButton}
      </button>
    </div>
  )
}
