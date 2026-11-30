import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { HandbookSelector } from './shared/components/HandbookSelector'
import { defaultLabBookingPageId, labBookingHref, nearbyHref, parseHashRoute } from './shared/navigation'
import type { SiteRoute } from './shared/navigation'
import { NearbyStoriesHandbook } from './handbooks/nearby-stories/NearbyStoriesHandbook'
import { LabBookingHandbook } from './handbooks/lab-booking/LabBookingHandbook'

function readCurrentRoute(): SiteRoute {
  return parseHashRoute(location.hash)
}

export function App() {
  const [route, setRoute] = useState<SiteRoute>(readCurrentRoute)

  useEffect(() => {
    const sync = () => {
      const next = readCurrentRoute()
      if (location.hash !== next.canonicalHash) {
        history.replaceState(null, '', next.canonicalHash)
      }
      setRoute(next)
      window.scrollTo(0, 0)
    }

    const initial = readCurrentRoute()
    if (location.hash !== initial.canonicalHash) {
      history.replaceState(null, '', initial.canonicalHash)
    }

    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  useEffect(() => {
    if (route.kind === 'selector') {
      document.title = 'Sổ tay sản phẩm — Nearby Stories & Lab Booking'
    } else if (route.handbook === 'lab-booking') {
      document.title = 'Lab Booking — Sổ tay sản phẩm'
    }
  }, [route])

  function goToHash(targetHash: string) {
    const next = parseHashRoute(targetHash)
    flushSync(() => {
      setRoute(next)
    })
    history.pushState(null, '', next.canonicalHash)
    window.scrollTo(0, 0)
  }

  if (route.kind === 'selector') {
    return (
      <HandbookSelector
        onSelectNearby={(pageId = 'gioi-thieu') => goToHash(nearbyHref(pageId))}
        onSelectLabBooking={(pageId = defaultLabBookingPageId) => goToHash(labBookingHref(pageId))}
      />
    )
  }

  if (route.handbook === 'nearby-stories') {
    return (
      <NearbyStoriesHandbook
        pageId={route.pageId}
        onNavigate={(pageId, push = true) => {
          const next = parseHashRoute(nearbyHref(pageId))
          setRoute(next)
          if (push) history.pushState(null, '', next.canonicalHash)
        }}
        onBackToSelector={() => goToHash('#/')}
      />
    )
  }

  return (
    <LabBookingHandbook
      pageId={route.pageId}
      onNavigate={pageId => goToHash(labBookingHref(pageId))}
      onBackToSelector={() => goToHash('#/')}
    />
  )
}
