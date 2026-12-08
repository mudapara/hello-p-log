import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { APP_NAME } from '../lib/constants'
import { absoluteUrl, getPageMeta, ogImageUrl } from '../lib/pageMeta'

function upsertMeta(selector: string, attributes: Record<string, string>, content: string) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    for (const [key, value] of Object.entries(attributes)) {
      el.setAttribute(key, value)
    }
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/** ルートに応じて title / description / OGP を更新する */
export function DocumentMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = getPageMeta(pathname)
    const url = absoluteUrl(meta.path === pathname || pathname === '/' ? meta.path : pathname)
    const image = ogImageUrl()

    document.title = meta.title

    upsertMeta('meta[name="description"]', { name: 'description' }, meta.description)
    upsertLink('canonical', url)

    upsertMeta('meta[property="og:type"]', { property: 'og:type' }, 'website')
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, APP_NAME)
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, meta.title)
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, meta.description)
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, url)
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, image)
    upsertMeta('meta[property="og:image:width"]', { property: 'og:image:width' }, '1200')
    upsertMeta('meta[property="og:image:height"]', { property: 'og:image:height' }, '630')
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale' }, 'ja_JP')

    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image')
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, meta.title)
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, meta.description)
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, image)
  }, [pathname])

  return null
}
