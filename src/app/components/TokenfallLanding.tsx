'use client'

import { useCallback, useState } from 'react'
import Link from 'next/link'
import Tokenfall from './tokenfall/Tokenfall'
import type { Metrics } from './tokenfall/field'
import { INCOMING, INTRO_TEXT, NAME, ROLE, pinnedLayout } from './tokenfall/pinnedLayout'

export default function TokenfallLanding() {
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [revealed, setRevealed] = useState(false)
  const reveal = useCallback(() => setRevealed(true), [])
  const links = metrics ? pinnedLayout(metrics).links : []

  return (
    <main className="landing">
      <Tokenfall className="landing-canvas" onMeasure={setMetrics} onReveal={reveal} />
      <h1 className="screen-reader-text">{NAME}</h1>
      <p className="screen-reader-text">{ROLE} {INCOMING} {INTRO_TEXT}</p>
      <nav className="tile-nav" aria-label="Portfolio" data-revealed={revealed}>
        {links.map(({ href, ...bounds }) => (
          <Link key={href} href={href} style={bounds}>
            <span className="screen-reader-text">{href === '/projects' ? 'Projects' : 'Experience'}</span>
          </Link>
        ))}
      </nav>
    </main>
  )
}
