export interface MetaData {
  title: string
  description: string
  ogTitle: string
  ogDescription: string
  ogImage: string
  ogUrl: string
  ogType: string
  ogSiteName: string
  twitterCard: string
  twitterSite: string
  twitterTitle: string
  twitterDescription: string
  twitterImage: string
  allMeta: { property: string; content: string }[]
}

function getMeta(doc: Document, attr: 'property' | 'name', value: string): string {
  const el =
    doc.querySelector(`meta[${attr}="${value}"]`) ??
    doc.querySelector(`meta[${attr}="${value}" i]`)
  return el?.getAttribute('content') ?? ''
}

export function parseMeta(html: string): MetaData {
  const parser = new DOMParser()
  const doc = parser.parseFromString(html, 'text/html')

  const allMeta: MetaData['allMeta'] = []
  doc.querySelectorAll('meta[property], meta[name]').forEach((el) => {
    const property = el.getAttribute('property') || el.getAttribute('name') || ''
    const content = el.getAttribute('content') ?? ''
    if (property) {
      allMeta.push({ property, content })
    }
  })

  return {
    title: doc.querySelector('title')?.textContent ?? '',
    description: getMeta(doc, 'name', 'description'),
    ogTitle: getMeta(doc, 'property', 'og:title'),
    ogDescription: getMeta(doc, 'property', 'og:description'),
    ogImage: getMeta(doc, 'property', 'og:image'),
    ogUrl: getMeta(doc, 'property', 'og:url'),
    ogType: getMeta(doc, 'property', 'og:type'),
    ogSiteName: getMeta(doc, 'property', 'og:site_name'),
    twitterCard: getMeta(doc, 'name', 'twitter:card'),
    twitterSite: getMeta(doc, 'name', 'twitter:site'),
    twitterTitle: getMeta(doc, 'name', 'twitter:title'),
    twitterDescription: getMeta(doc, 'name', 'twitter:description'),
    twitterImage: getMeta(doc, 'name', 'twitter:image'),
    allMeta,
  }
}

export function getDisplayTitle(meta: MetaData): string {
  return meta.ogTitle || meta.twitterTitle || meta.title
}

export function getDisplayDescription(meta: MetaData): string {
  return meta.ogDescription || meta.twitterDescription || meta.description
}

export function getDisplayImage(meta: MetaData): string {
  return meta.ogImage || meta.twitterImage
}

export function rewriteMetaUrls(meta: MetaData, fetchedUrl: string): MetaData {
  try {
    const parsed = new URL(fetchedUrl)
    if (!parsed.hostname.includes('localhost')) return meta

    const localhostHost = `localhost:${parsed.port || '3000'}`
    const rewrite = (val: string) => val.replace(/fullstack\.trade/g, localhostHost)

    return {
      ...meta,
      ogImage: rewrite(meta.ogImage),
      ogUrl: rewrite(meta.ogUrl),
      twitterImage: rewrite(meta.twitterImage),
      allMeta: meta.allMeta.map((m) => ({ ...m, content: rewrite(m.content) })),
    }
  } catch {
    return meta
  }
}

export function getDomain(url: string): string {
  try {
    return new URL(url).hostname
  } catch {
    return url
  }
}
