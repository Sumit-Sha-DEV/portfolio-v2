import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Info,
  Loader2,
  Mail,
  Send,
} from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { ActionButton, ActionLink } from '@/components/ui/ActionLink'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHeader } from '@/components/ui/Section'
import { SocialLinks } from '@/components/ui/SocialLinks'
import {
  getFormspreeEndpoint,
  submitContactForm,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '@/lib/contact'
import type { PublicContact, PublicSocialProfile } from '@/types/portfolio'

export interface ContactSectionProps {
  readonly contact: PublicContact
  readonly socialProfiles: readonly PublicSocialProfile[]
  readonly formspreeEndpoint?: string | null
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  honeypot: '',
}

export function ContactSection({
  contact,
  socialProfiles,
  formspreeEndpoint,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false)
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [submitState, setSubmitState] = useState<
    | { readonly status: 'idle' }
    | { readonly status: 'submitting' }
    | { readonly status: 'success'; readonly message: string }
    | { readonly status: 'error'; readonly message: string }
  >({ status: 'idle' })

  const resetTimerRef = useRef<number | null>(null)
  const nameInputRef = useRef<HTMLInputElement>(null)
  const emailInputRef = useRef<HTMLInputElement>(null)
  const subjectInputRef = useRef<HTMLInputElement>(null)
  const messageInputRef = useRef<HTMLTextAreaElement>(null)
  const baseId = useId()

  const resolvedEndpoint =
    formspreeEndpoint !== undefined
      ? getFormspreeEndpoint(formspreeEndpoint ?? '')
      : getFormspreeEndpoint()

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current)
      }
    }
  }, [])

  const handleCopyEmail = async () => {
    if (!contact.email || !navigator.clipboard) {
      return
    }

    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current)
      }
      resetTimerRef.current = window.setTimeout(() => {
        setCopied(false)
        resetTimerRef.current = null
      }, 2000)
    } catch {
      setCopied(false)
    }
  }

  const updateField = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (field !== 'honeypot' && errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
    if (submitState.status === 'success' || submitState.status === 'error') {
      setSubmitState({ status: 'idle' })
    }
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (submitState.status === 'submitting') {
      return
    }

    const validationErrors = validateContactForm(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      if (validationErrors.name) {
        nameInputRef.current?.focus()
      } else if (validationErrors.email) {
        emailInputRef.current?.focus()
      } else if (validationErrors.subject) {
        subjectInputRef.current?.focus()
      } else if (validationErrors.message) {
        messageInputRef.current?.focus()
      }
      return
    }

    setErrors({})
    setSubmitState({ status: 'submitting' })

    const result = await submitContactForm(resolvedEndpoint, values)
    if (result.ok) {
      setValues(INITIAL_VALUES)
      setSubmitState({
        status: 'success',
        message: 'Message sent successfully. Thank you for reaching out.',
      })
    } else {
      setSubmitState({
        status: 'error',
        message: result.message,
      })
    }
  }

  const nameId = `${baseId}-name`
  const emailId = `${baseId}-email`
  const subjectId = `${baseId}-subject`
  const messageId = `${baseId}-message`

  return (
    <Section id="contact" labelledBy="contact-heading" tone="surface">
      <Reveal>
        <div className="grid grid-cols-1 gap-8 rounded-lg border border-border bg-elevated p-6 shadow-xs sm:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
            <div>
              <SectionHeader
                headingId="contact-heading"
                eyebrow="Contact"
                title="Get in Touch"
                description={contact.inquiryNote}
              />

              <div className="space-y-4">
                {contact.email ? (
                  <div className="flex flex-wrap items-center gap-2.5">
                    <ActionLink
                      href={`mailto:${contact.email}`}
                      variant="secondary"
                      className="max-w-full break-all"
                    >
                      <Mail className="size-4 shrink-0" aria-hidden="true" />
                      <span>{contact.email}</span>
                    </ActionLink>

                    <ActionButton
                      onClick={() => void handleCopyEmail()}
                      variant="ghost"
                      ariaLabel="Copy email address"
                    >
                      {copied ? (
                        <>
                          <Check
                            className="size-4 text-success"
                            aria-hidden="true"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-4" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </ActionButton>
                  </div>
                ) : null}

                {contact.resumeUrl ? (
                  <div>
                    <ActionLink
                      href={contact.resumeUrl}
                      variant="secondary"
                      external
                      ariaLabel="Open or download resume PDF in a new tab"
                    >
                      <FileText className="size-4" aria-hidden="true" />
                      <span>Download Resume</span>
                    </ActionLink>
                  </div>
                ) : null}

                {socialProfiles.length > 0 ? (
                  <div className="pt-2">
                    <p className="mb-2.5 font-mono text-xs uppercase tracking-wider text-ink-muted">
                      Profiles
                    </p>
                    <SocialLinks profiles={socialProfiles} variant="pill" />
                  </div>
                ) : null}
              </div>

              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>
          </div>

          <div className="min-w-0 border-t border-border pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            {!resolvedEndpoint ? (
              <div
                role="status"
                className="mb-5 flex items-start gap-2.5 rounded-md border border-warning-border bg-warning-soft px-4 py-3 text-xs leading-relaxed text-ink-secondary"
              >
                <Info
                  className="mt-0.5 size-4 shrink-0 text-warning"
                  aria-hidden="true"
                />
                <span>
                  Form delivery is awaiting{' '}
                  <code className="font-mono font-medium text-ink-primary">
                    VITE_FORMSPREE_ENDPOINT
                  </code>{' '}
                  configuration (in <code className="font-mono">.env.local</code>{' '}
                  or GitHub Actions repository variables). Direct links remain
                  active on the left.
                </span>
              </div>
            ) : null}

            <form
              onSubmit={(event) => void handleSubmit(event)}
              noValidate
              className="space-y-4"
            >
              {/* Honeypot field for bot filtering */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor={`${baseId}-gotcha`}>
                  Leave this field blank
                </label>
                <input
                  id={`${baseId}-gotcha`}
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.honeypot}
                  onChange={(event) =>
                    updateField('honeypot', event.target.value)
                  }
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={nameId}
                    className="mb-1.5 block text-sm font-medium text-ink-primary"
                  >
                    Full name
                  </label>
                  <input
                    ref={nameInputRef}
                    id={nameId}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) =>
                      updateField('name', event.target.value)
                    }
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? `${nameId}-error` : undefined}
                    placeholder="Jane Doe"
                    className="min-h-11 w-full rounded-md border border-border-strong bg-canvas px-3.5 py-2 text-sm text-ink-primary placeholder:text-ink-muted transition-colors focus:border-accent"
                  />
                  {errors.name ? (
                    <p
                      id={`${nameId}-error`}
                      role="alert"
                      className="mt-1.5 text-xs text-danger"
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor={emailId}
                    className="mb-1.5 block text-sm font-medium text-ink-primary"
                  >
                    Email
                  </label>
                  <input
                    ref={emailInputRef}
                    id={emailId}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) =>
                      updateField('email', event.target.value)
                    }
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={
                      errors.email ? `${emailId}-error` : undefined
                    }
                    placeholder="you@company.com"
                    className="min-h-11 w-full rounded-md border border-border-strong bg-canvas px-3.5 py-2 text-sm text-ink-primary placeholder:text-ink-muted transition-colors focus:border-accent"
                  />
                  {errors.email ? (
                    <p
                      id={`${emailId}-error`}
                      role="alert"
                      className="mt-1.5 text-xs text-danger"
                    >
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor={subjectId}
                  className="mb-1.5 block text-sm font-medium text-ink-primary"
                >
                  Subject
                </label>
                <input
                  ref={subjectInputRef}
                  id={subjectId}
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(event) =>
                    updateField('subject', event.target.value)
                  }
                  aria-invalid={errors.subject ? 'true' : undefined}
                  aria-describedby={
                    errors.subject ? `${subjectId}-error` : undefined
                  }
                  placeholder="Full Stack Developer role / Project inquiry"
                  className="min-h-11 w-full rounded-md border border-border-strong bg-canvas px-3.5 py-2 text-sm text-ink-primary placeholder:text-ink-muted transition-colors focus:border-accent"
                />
                {errors.subject ? (
                  <p
                    id={`${subjectId}-error`}
                    role="alert"
                    className="mt-1.5 text-xs text-danger"
                  >
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor={messageId}
                  className="mb-1.5 block text-sm font-medium text-ink-primary"
                >
                  Message
                </label>
                <textarea
                  ref={messageInputRef}
                  id={messageId}
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(event) =>
                    updateField('message', event.target.value)
                  }
                  aria-invalid={errors.message ? 'true' : undefined}
                  aria-describedby={
                    errors.message ? `${messageId}-error` : undefined
                  }
                  placeholder="Share role details, project scope, or timeline..."
                  className="w-full rounded-md border border-border-strong bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted transition-colors focus:border-accent"
                />
                {errors.message ? (
                  <p
                    id={`${messageId}-error`}
                    role="alert"
                    className="mt-1.5 text-xs text-danger"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {submitState.status === 'success' ? (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-md border border-success-border bg-success-soft px-4 py-3 text-sm text-success"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{submitState.message}</span>
                </div>
              ) : null}

              {submitState.status === 'error' ? (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-md border border-danger-border bg-danger-soft px-4 py-3 text-sm text-danger"
                >
                  <AlertCircle
                    className="mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{submitState.message}</span>
                </div>
              ) : null}

              <div className="pt-1">
                <ActionButton
                  type="submit"
                  variant="primary"
                  disabled={submitState.status === 'submitting'}
                  className="w-full sm:w-auto"
                >
                  {submitState.status === 'submitting' ? (
                    <>
                      <Loader2
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="size-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </ActionButton>
              </div>
            </form>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
