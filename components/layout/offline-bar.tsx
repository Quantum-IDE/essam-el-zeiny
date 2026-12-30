'use client'

import { useSyncExternalStore } from 'react'

function subscribe(notify: () => void) {
  window.addEventListener('online', notify)
  window.addEventListener('offline', notify)
  return () => {
    window.removeEventListener('online', notify)
    window.removeEventListener('offline', notify)
  }
}

export function OfflineBar() {
  const online = useSyncExternalStore(subscribe, () => navigator.onLine, () => true)
  return (
    <div role="status">
      {!online && <p className="ground-ink type-small px-5 py-2 text-center">لا يوجد اتصال بالإنترنت. المحتوى المفتوح ما زال ظاهرًا.</p>}
    </div>
  )
}
