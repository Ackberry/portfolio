import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'

export default function ExternalLink({
  href,
  children,
  className,
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <a
      className={className ? `mini-link ${className}` : 'mini-link'}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ArrowUpRight aria-hidden="true" />
    </a>
  )
}
