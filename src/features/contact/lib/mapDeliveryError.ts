import { CONTACT_COPY } from '../config'

export function mapDeliveryError(error: unknown): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    if (error.message.toLowerCase().includes('network')) {
      return 'Network issue detected. Please check your connection and try again.'
    }
    if (error.message.toLowerCase().includes('config')) {
      return 'Contact delivery is temporarily unavailable. Please use the fallback contact option.'
    }
  }

  return CONTACT_COPY.genericError
}
