import { sanitizeExternalUrl } from '@/lib/content'

export interface ContactFormValues {
  readonly name: string
  readonly email: string
  readonly subject: string
  readonly message: string
  readonly honeypot: string
}

export interface ContactFormErrors {
  readonly name?: string
  readonly email?: string
  readonly subject?: string
  readonly message?: string
}

export type ContactSubmitResult =
  | { readonly ok: true }
  | { readonly ok: false; readonly message: string }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const REQUEST_TIMEOUT_MS = 15000

export function getFormspreeEndpoint(override?: string): string | null {
  const raw =
    override ??
    (typeof import.meta.env.VITE_FORMSPREE_ENDPOINT === 'string'
      ? import.meta.env.VITE_FORMSPREE_ENDPOINT
      : '')
  return sanitizeExternalUrl(raw)
}

export function validateContactForm(
  values: ContactFormValues,
): ContactFormErrors {
  const errors: {
    name?: string
    email?: string
    subject?: string
    message?: string
  } = {}

  const trimmedName = values.name.trim()
  const trimmedEmail = values.email.trim()
  const trimmedSubject = values.subject.trim()
  const trimmedMessage = values.message.trim()

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).'
  } else if (trimmedName.length > 120) {
    errors.name = 'Full name must be 120 characters or fewer.'
  }

  if (!EMAIL_PATTERN.test(trimmedEmail) || trimmedEmail.length > 254) {
    errors.email = 'Please enter a valid email address.'
  }

  if (trimmedSubject.length < 3) {
    errors.subject = 'Please enter a brief subject (at least 3 characters).'
  } else if (trimmedSubject.length > 160) {
    errors.subject = 'Subject must be 160 characters or fewer.'
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).'
  } else if (trimmedMessage.length > 4000) {
    errors.message = 'Message must be 4,000 characters or fewer.'
  }

  return errors
}

export async function submitContactForm(
  endpoint: string | null,
  values: ContactFormValues,
  fetchImpl: typeof fetch = fetch,
): Promise<ContactSubmitResult> {
  if (!endpoint) {
    return {
      ok: false,
      message:
        'Contact form submission is not yet configured. Set VITE_FORMSPREE_ENDPOINT in your environment to enable direct messages.',
    }
  }

  if (values.honeypot.trim().length > 0) {
    return {
      ok: false,
      message: 'Submission blocked by spam protection.',
    }
  }

  const controller =
    typeof AbortController !== 'undefined' ? new AbortController() : null
  const timeoutId =
    controller !== null
      ? globalThis.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
      : null

  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
        _gotcha: values.honeypot,
      }),
      ...(controller ? { signal: controller.signal } : {}),
    })

    if (!response.ok) {
      let errorMessage =
        'Unable to send your message right now. Please try again or reach out via the verified links.'
      try {
        const data = (await response.json()) as {
          readonly errors?: readonly { readonly message?: string }[]
          readonly error?: string
        }
        const firstError = data.errors?.[0]?.message ?? data.error
        if (firstError) {
          errorMessage = firstError
        }
      } catch {
        // Keep generic error message when response body is not JSON
      }
      return { ok: false, message: errorMessage }
    }

    try {
      const data = (await response.json()) as {
        readonly ok?: boolean
        readonly error?: string
        readonly errors?: readonly { readonly message?: string }[]
      }
      if (data.ok === false) {
        return {
          ok: false,
          message:
            data.errors?.[0]?.message ??
            data.error ??
            'Unable to send your message right now. Please try again later.',
        }
      }
    } catch {
      // Treat 2xx empty or non-JSON responses from Formspree as success
    }

    return { ok: true }
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      return {
        ok: false,
        message:
          'Request timed out while sending your message. Please try again.',
      }
    }
    return {
      ok: false,
      message:
        'Network error while sending your message. Please check your connection and try again.',
    }
  } finally {
    if (timeoutId !== null) {
      globalThis.clearTimeout(timeoutId)
    }
  }
}
