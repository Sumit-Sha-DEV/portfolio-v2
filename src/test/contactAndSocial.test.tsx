import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { ContactSection } from '@/components/sections/ContactSection'
import { SocialLinks } from '@/components/ui/SocialLinks'
import {
  getFormspreeEndpoint,
  submitContactForm,
  validateContactForm,
} from '@/lib/contact'
import { resolveResumeHref, toPublicSocialProfiles } from '@/lib/content'

describe('Contact form validation, Formspree integration, and social links', () => {
  it('validates contact form fields and blocks invalid input', () => {
    const errors = validateContactForm({
      name: 'A',
      email: 'not-an-email',
      subject: 'Hi',
      message: 'Short',
      honeypot: '',
    })

    expect(errors.name).toBeDefined()
    expect(errors.email).toBeDefined()
    expect(errors.subject).toBeDefined()
    expect(errors.message).toBeDefined()

    expect(
      validateContactForm({
        name: 'Jane Doe',
        email: 'jane@example.com',
        subject: 'Frontend Role',
        message: 'Interested in discussing a React and TypeScript engineering position.',
        honeypot: '',
      }),
    ).toEqual({})
  })

  it('refuses submission when Formspree endpoint is unconfigured or honeypot is filled', async () => {
    expect(getFormspreeEndpoint('')).toBeNull()
    expect(getFormspreeEndpoint('javascript:alert(1)')).toBeNull()
    expect(getFormspreeEndpoint('https://formspree.io/f/abcd1234')).toBe(
      'https://formspree.io/f/abcd1234',
    )

    const unconfigured = await submitContactForm(null, {
      name: 'Jane Doe',
      email: 'jane@example.com',
      subject: 'Role inquiry',
      message: 'We have an opening for a Full Stack Developer.',
      honeypot: '',
    })
    expect(unconfigured.ok).toBe(false)

    const mockFetch = vi.fn()
    const spamBlocked = await submitContactForm(
      'https://formspree.io/f/abcd1234',
      {
        name: 'Bot',
        email: 'bot@example.com',
        subject: 'Spam',
        message: 'Automated spam payload here.',
        honeypot: 'filled-by-bot',
      },
      mockFetch as unknown as typeof fetch,
    )
    expect(spamBlocked.ok).toBe(false)
    expect(mockFetch).not.toHaveBeenCalled()
  })

  it('shows configuration notice when unconfigured and submits cleanly when configured', async () => {
    const { rerender, container } = render(
      <ContactSection
        contact={{
          email: null,
          resumeUrl: null,
          inquiryNote: 'Open to remote roles.',
        }}
        socialProfiles={[
          { id: 'github', label: 'GitHub', url: 'https://github.com/Sumit-Sha-DEV' },
        ]}
        formspreeEndpoint={null}
      />,
    )

    expect(
      screen.getByText(/VITE_FORMSPREE_ENDPOINT/i),
    ).toBeInTheDocument()

    // Submit empty form -> accessible validation errors
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }))
    expect(screen.getAllByRole('alert').length).toBeGreaterThanOrEqual(4)

    const axeResults = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(axeResults.violations).toEqual([])

    // Now test configured endpoint success flow
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: true }), { status: 200 }),
      )

    rerender(
      <ContactSection
        contact={{
          email: null,
          resumeUrl: null,
          inquiryNote: 'Open to remote roles.',
        }}
        socialProfiles={[]}
        formspreeEndpoint="https://formspree.io/f/testform"
      />,
    )

    fireEvent.change(screen.getByLabelText(/Full name/i), {
      target: { value: 'Alex Rivera' },
    })
    fireEvent.change(screen.getByLabelText(/^Email$/i), {
      target: { value: 'alex@company.com' },
    })
    fireEvent.change(screen.getByLabelText(/Subject/i), {
      target: { value: 'Full Stack Engineer Interview' },
    })
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: 'Would love to schedule an intro call next week.' },
    })
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }))

    await waitFor(() => {
      expect(
        screen.getByText(/Message sent successfully/i),
      ).toBeInTheDocument()
    })

    expect(fetchSpy).toHaveBeenCalledWith(
      'https://formspree.io/f/testform',
      expect.objectContaining({ method: 'POST' }),
    )
    fetchSpy.mockRestore()
  })

  it('gates empty/invalid social links and validates resume paths safely', () => {
    const sanitized = toPublicSocialProfiles([
      {
        id: 'github',
        label: 'GitHub',
        url: 'https://github.com/Sumit-Sha-DEV',
        status: 'confirmed',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        url: '',
        status: 'confirmed',
      },
      {
        id: 'instagram',
        label: 'Instagram',
        url: 'javascript:alert(1)',
        status: 'confirmed',
      },
      {
        id: 'facebook',
        label: 'Facebook',
        url: 'https://facebook.com/example',
        status: 'not-provided',
      },
    ])

    expect(sanitized).toEqual([
      { id: 'github', label: 'GitHub', url: 'https://github.com/Sumit-Sha-DEV' },
    ])

    expect(resolveResumeHref('resume.pdf')).toBe(
      `${import.meta.env.BASE_URL}resume.pdf`,
    )
    expect(resolveResumeHref('/documents/sumit.resume.pdf')).toBe(
      `${import.meta.env.BASE_URL}documents/sumit.resume.pdf`,
    )
    expect(resolveResumeHref('../secret.pdf')).toBeNull()
    expect(resolveResumeHref('https://example.com/cv.pdf')).toBe(
      'https://example.com/cv.pdf',
    )
    expect(resolveResumeHref('')).toBeNull()
    expect(resolveResumeHref('javascript:alert(1)')).toBeNull()

    render(
      <SocialLinks
        profiles={[
          { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/test' },
          { id: 'instagram', label: 'Instagram', url: 'https://instagram.com/test' },
          { id: 'facebook', label: 'Facebook', url: 'https://facebook.com/test' },
        ]}
      />,
    )
    expect(
      screen.getByRole('link', { name: /Visit LinkedIn profile/i }),
    ).toHaveAttribute('rel', 'noopener noreferrer')
    expect(
      screen.getByRole('link', { name: /Visit Instagram profile/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /Visit Facebook profile/i }),
    ).toBeInTheDocument()
  })

  it('displays API error alert cleanly when Formspree rejects submission and gates Download Resume until configured', async () => {
    const fetchErrorSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ errors: [{ message: 'Invalid form ID' }] }), {
        status: 404,
      }),
    )

    const { rerender } = render(
      <ContactSection
        contact={{
          email: null,
          resumeUrl: null,
          inquiryNote: 'Open to remote roles.',
        }}
        socialProfiles={[]}
        formspreeEndpoint="https://formspree.io/f/badid"
      />,
    )

    expect(
      screen.queryByRole('link', { name: /Download Resume/i }),
    ).toBeNull()

    fireEvent.change(screen.getByLabelText(/Full name/i), {
      target: { value: 'Alex Rivera' },
    })
    fireEvent.change(screen.getByLabelText(/^Email$/i), {
      target: { value: 'alex@company.com' },
    })
    fireEvent.change(screen.getByLabelText(/Subject/i), {
      target: { value: 'Role Discussion' },
    })
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: 'Sharing details about a senior React position.' },
    })
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }))

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Invalid form ID')
    })

    rerender(
      <ContactSection
        contact={{
          email: null,
          resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
          inquiryNote: 'Open to remote roles.',
        }}
        socialProfiles={[]}
        formspreeEndpoint="https://formspree.io/f/badid"
      />,
    )

    expect(
      screen.getByRole('link', { name: /Open or download resume PDF/i }),
    ).toHaveAttribute('href', `${import.meta.env.BASE_URL}resume.pdf`)

    fetchErrorSpy.mockRestore()
  })
})
