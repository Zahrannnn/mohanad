const DEFAULT_FALLBACK_EMAIL = 'appointments@neurovisioncare.com'

export const fallbackContactEmail =
  import.meta.env.VITE_CONTACT_FALLBACK_EMAIL ?? DEFAULT_FALLBACK_EMAIL
