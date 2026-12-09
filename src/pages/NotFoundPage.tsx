import { PageMeta } from '@/components/seo/PageMeta'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export function NotFoundPage() {
  return (
    <div className="flex min-h-[80dvh] items-center watercolor-wash pt-[var(--header-height)]">
      <PageMeta title="Page not found" path="/404" noIndex />
      <Container className="py-24">
        <p className="text-eyebrow text-sunset">404</p>
        <h1 className="mt-4 max-w-3xl font-display text-h1">
          This page has wandered off the canvas.
        </h1>
        <p className="mt-6 max-w-xl text-lead text-midnight/70">
          The work you are looking for may have been moved, unpublished, or never existed on this
          gallery wall.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button to="/" variant="primary" size="lg">
            Return home
          </Button>
          <Button to="/gallery" variant="secondary" size="lg">
            Explore the gallery
          </Button>
        </div>
      </Container>
    </div>
  )
}
