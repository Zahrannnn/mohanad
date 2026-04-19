import { fallbackContactEmail } from '../fallbackContact'
import { useContactForm } from '../hooks/useContactForm'
import { ContactFormActions } from './ContactFormActions'
import { ContactFormFields } from './ContactFormFields'

export function ContactForm() {
  const {
    values,
    errors,
    feedback,
    isSubmitting,
    canSubmit,
    updateField,
    submitForm,
    resetForm,
  } = useContactForm()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    await submitForm()
  }

  return (
    <div className="contact-wrapper">
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <ContactFormFields
          values={values}
          errors={errors}
          disabled={isSubmitting}
          onFieldChange={updateField}
        />

        <ContactFormActions isSubmitting={isSubmitting} canSubmit={canSubmit} />

        {feedback.state === 'success' ? (
          <div className="contact-feedback success">
            <p>{feedback.message}</p>
            {feedback.inquiryReference ? (
              <p>Inquiry reference: {feedback.inquiryReference}</p>
            ) : null}
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetForm}
            >
              Send another message
            </button>
          </div>
        ) : null}

        {feedback.state === 'error' ? (
          <div className="contact-feedback error">
            <p>{feedback.message}</p>
            <p>
              Fallback contact:{' '}
              <a href={`mailto:${fallbackContactEmail}`}>{fallbackContactEmail}</a>
            </p>
          </div>
        ) : null}
      </form>
    </div>
  )
}
