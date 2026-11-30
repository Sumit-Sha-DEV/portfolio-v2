import { ArrowLeft, FolderSearch } from 'lucide-react'
import { ActionLink } from '@/components/ui/ActionLink'
import { Container } from '@/components/ui/Container'

export interface CaseStudyNotFoundProps {
  readonly hasPublishableProjects: boolean
}

export function CaseStudyNotFound({
  hasPublishableProjects,
}: CaseStudyNotFoundProps) {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="bg-canvas py-20 md:py-28"
    >
      <Container narrow>
        <div className="rounded-lg border border-border bg-elevated p-6 sm:p-10">
          <div className="flex items-center gap-2.5 text-accent">
            <FolderSearch className="size-5 shrink-0" aria-hidden="true" />
            <span className="font-mono text-xs font-medium uppercase tracking-wider">
              Case Study Unavailable
            </span>
          </div>

          <h1
            id="not-found-heading"
            className="mt-4 text-2xl font-semibold tracking-tight text-ink-primary sm:text-3xl"
          >
            Project Case Study Not Found
          </h1>

          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            {hasPublishableProjects
              ? 'The requested project route does not match a published case study. You can return to the portfolio homepage or browse verified projects below.'
              : 'No published case study matches this route yet. Published project case studies will become accessible here once verification is completed.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ActionLink href="#top" variant="primary">
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>Return to Homepage</span>
            </ActionLink>
            <ActionLink href="#projects" variant="secondary">
              <span>View Projects Section</span>
            </ActionLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
