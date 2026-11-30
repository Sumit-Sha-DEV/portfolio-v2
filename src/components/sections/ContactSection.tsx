import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ActionButton, ActionLink } from '@/components/ui/ActionLink'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { PublicContact, PublicSocialProfile } from '@/types/portfolio'

export interface ContactSectionProps {
  readonly contact: PublicContact
  readonly socialProfiles: readonly PublicSocialProfile[]
}

export function ContactSection({
  contact,
  socialProfiles,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false)
  const resetTimerRef = useRef<number | null>(null)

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

  return (
    <Section id="contact" labelledBy="contact-heading" tone="surface">
      <div className="rounded-lg border border-border bg-elevated p-6 sm:p-10">
        <SectionHeader
          headingId="contact-heading"
          eyebrow="Contact"
          title="Get in Touch"
          description={contact.inquiryNote}
        />

        <div className="flex flex-wrap items-center gap-3">
          {contact.email ? (
            <>
              <ActionLink href={`mailto:${contact.email}`} variant="primary">
                <Mail className="size-4" aria-hidden="true" />
                <span>{contact.email}</span>
              </ActionLink>

              <ActionButton
                onClick={() => void handleCopyEmail()}
                variant="secondary"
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
                    <span>Copy Email</span>
                  </>
                )}
              </ActionButton>
            </>
          ) : null}

          {socialProfiles.map((profile) => (
            <ActionLink
              key={profile.id}
              href={profile.url}
              variant={contact.email ? 'secondary' : 'primary'}
              external
            >
              <span>{profile.label}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ActionLink>
          ))}

          {contact.resumeUrl ? (
            <ActionLink href={contact.resumeUrl} variant="secondary" external>
              <FileText className="size-4" aria-hidden="true" />
              <span>Resume</span>
            </ActionLink>
          ) : null}
        </div>

        <span className="sr-only" aria-live="polite">
          {copied ? 'Email address copied to clipboard.' : ''}
        </span>
      </div>
    </Section>
  )
}
