import type { ContactFieldErrors, ContactFormValues } from '../types'

interface ContactFormFieldsProps {
  values: ContactFormValues
  errors: ContactFieldErrors
  disabled: boolean
  onFieldChange: (field: keyof ContactFormValues, value: string) => void
}

export function ContactFormFields({
  values,
  errors,
  disabled,
  onFieldChange,
}: ContactFormFieldsProps) {
  return (
    <div className="contact-fields">
      <label className="contact-label" htmlFor="fullName">
        Full name
      </label>
      <input
        id="fullName"
        className={`contact-input ${errors.fullName ? 'has-error' : ''}`}
        value={values.fullName}
        onChange={(event) => onFieldChange('fullName', event.target.value)}
        disabled={disabled}
        autoComplete="name"
      />
      {errors.fullName ? <p className="field-error">{errors.fullName}</p> : null}

      <label className="contact-label" htmlFor="email">
        Email address
      </label>
      <input
        id="email"
        type="email"
        className={`contact-input ${errors.email ? 'has-error' : ''}`}
        value={values.email}
        onChange={(event) => onFieldChange('email', event.target.value)}
        disabled={disabled}
        autoComplete="email"
      />
      {errors.email ? <p className="field-error">{errors.email}</p> : null}

      <label className="contact-label" htmlFor="subject">
        Subject
      </label>
      <input
        id="subject"
        className={`contact-input ${errors.subject ? 'has-error' : ''}`}
        value={values.subject}
        onChange={(event) => onFieldChange('subject', event.target.value)}
        disabled={disabled}
      />
      {errors.subject ? <p className="field-error">{errors.subject}</p> : null}

      <label className="contact-label" htmlFor="message">
        Message
      </label>
      <textarea
        id="message"
        className={`contact-input contact-textarea ${errors.message ? 'has-error' : ''}`}
        value={values.message}
        onChange={(event) => onFieldChange('message', event.target.value)}
        disabled={disabled}
      />
      {errors.message ? <p className="field-error">{errors.message}</p> : null}
    </div>
  )
}
