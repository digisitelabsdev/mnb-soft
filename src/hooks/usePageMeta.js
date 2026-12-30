import { useEffect } from 'react'

const upsertMeta = (selector, attrs) => {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, value))
}

export default function usePageMeta({ title, description, canonical, ogImage, ogImageAlt, ogType = 'website' }) {
  useEffect(() => {
    const previousTitle = document.title
    const previousCanonical = document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')

    document.title = title
    upsertMeta('meta[name="description"]', { name: 'description', content: description })
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description })
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: ogType })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical })
    if (ogImage) upsertMeta('meta[property="og:image"]', { property: 'og:image', content: ogImage })
    if (ogImageAlt) upsertMeta('meta[property="og:image:alt"]', { property: 'og:image:alt', content: ogImageAlt })
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title })
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description })
    if (ogImage) upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: ogImage })

    let canonicalEl = document.head.querySelector('link[rel="canonical"]')
    if (!canonicalEl) {
      canonicalEl = document.createElement('link')
      canonicalEl.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalEl)
    }
    canonicalEl.setAttribute('href', canonical)

    return () => {
      document.title = previousTitle
      if (previousCanonical && canonicalEl) canonicalEl.setAttribute('href', previousCanonical)
    }
  }, [title, description, canonical, ogImage, ogImageAlt, ogType])
}
