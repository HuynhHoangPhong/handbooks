import { pages as nearbyPages } from '../handbooks/nearby-stories/content/editorial'
import type { HandbookId } from './lib/assets'

export type SiteRoute =
  | { kind: 'selector'; canonicalHash: '#/' }
  | { kind: 'handbook'; handbook: HandbookId; pageId: string; canonicalHash: string }

const nearbyPageIds = new Set(nearbyPages.map(p => p.id))
const defaultNearbyPageId = nearbyPages[0]!.id
export const defaultLabBookingPageId = 'gioi-thieu'

export const handbookHref = (handbook: HandbookId, pageId?: string): string =>
  pageId ? `#/${handbook}/${pageId}` : `#/${handbook}`

export const nearbyHref = (pageId: string): string => `#/nearby-stories/${pageId}`
export const labBookingHref = (pageId?: string): string =>
  pageId ? `#/lab-booking/${pageId}` : '#/lab-booking'

export function parseHashRoute(rawHash: string): SiteRoute {
  let cleaned = ''
  try {
    cleaned = decodeURIComponent(rawHash.replace(/^#\/?/, '')).replace(/\/+$/, '').trim()
  } catch {
    cleaned = rawHash.replace(/^#\/?/, '').replace(/\/+$/, '').trim()
  }

  if (!cleaned) {
    return { kind: 'selector', canonicalHash: '#/' }
  }

  const [first, ...rest] = cleaned.split('/')
  const subPath = rest.join('/')

  if (first === 'nearby-stories') {
    const pageId = subPath && nearbyPageIds.has(subPath) ? subPath : defaultNearbyPageId
    return {
      kind: 'handbook',
      handbook: 'nearby-stories',
      pageId,
      canonicalHash: nearbyHref(pageId),
    }
  }

  if (first === 'lab-booking') {
    const pageId = subPath || defaultLabBookingPageId
    return {
      kind: 'handbook',
      handbook: 'lab-booking',
      pageId,
      canonicalHash: `#/lab-booking/${pageId}`,
    }
  }

  // Backward compatibility for legacy Nearby Stories links such as #/uc6 or #/dfd-level-1
  if (!subPath && first && nearbyPageIds.has(first)) {
    return {
      kind: 'handbook',
      handbook: 'nearby-stories',
      pageId: first,
      canonicalHash: nearbyHref(first),
    }
  }

  return { kind: 'selector', canonicalHash: '#/' }
}
