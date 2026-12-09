import { Helmet } from 'react-helmet-async'

type PageMetaProps = {
  title: string
  description?: string
  path?: string
  image?: string
  noIndex?: boolean
}

const SITE_NAME = import.meta.env.VITE_SITE_NAME ?? 'Ini Brown'
const APP_URL = import.meta.env.VITE_APP_URL ?? 'http://localhost:5173'

export function PageMeta({
  title,
  description = 'Ini Brown — Nigerian Master Watercolourist. A Lifetime Expressed in Colour.',
  path = '/',
  image,
  noIndex = false,
}: PageMetaProps) {
  const fullTitle = title === SITE_NAME ? title : `${title} · ${SITE_NAME}`
  const url = `${APP_URL}${path}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noIndex ? <meta name="robots" content="noindex, nofollow" /> : null}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      {image ? <meta property="og:image" content={image} /> : null}
      <meta name="twitter:card" content={image ? 'summary_large_image' : 'summary'} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  )
}
