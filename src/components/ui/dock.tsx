'use client'

import { useState, type ComponentType } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

type DockItem = {
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
  label: string
  href: string
  newTab?: boolean
}

interface DockProps {
  className?: string
  items: DockItem[]
  activeHref?: string
}

export default function Dock({ items, className, activeHref }: DockProps) {
  const [hovered, setHovered] = useState<string | null>(null)
  const reducedMotion = useReducedMotion()

  return (
    <div className={cn('flex w-full items-center justify-center py-12', className)}>
      <motion.div
        animate={reducedMotion ? undefined : { y: [0, -2, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="flex items-end gap-0.5 rounded-3xl border border-border bg-background/95 px-2 py-2 shadow-lg backdrop-blur-2xl sm:gap-2 sm:px-3"
        style={{ transformPerspective: 600, rotateX: 10 }}
      >
        <TooltipProvider delayDuration={100}>
          {items.map(({ icon: Icon, label, href, newTab }) => {
            const active = href === activeHref
            const isHovered = hovered === href
            const icon = <Icon className="size-[18px] sm:size-5" aria-hidden />
            const contents = (
              <>
                {icon}
                {active && <span className="absolute bottom-1 size-1 rounded-full bg-primary" aria-hidden />}
              </>
            )

            return (
              <Tooltip key={href}>
                <motion.div
                  onHoverStart={() => setHovered(href)}
                  onHoverEnd={() => setHovered(null)}
                  animate={reducedMotion ? undefined : { scale: isHovered ? 1.2 : 1, rotate: isHovered ? -5 : 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="relative"
                >
                  <TooltipTrigger asChild>
                    <Button
                      asChild
                      variant="ghost"
                      size="icon"
                      className={cn(
                        'relative size-9 rounded-2xl text-foreground no-underline sm:size-10',
                        active && 'bg-accent text-primary',
                        isHovered && 'shadow-md ring-1 ring-primary/40',
                      )}
                    >
                      {href.startsWith('/') ? (
                        <Link href={href} aria-label={label} aria-current={active ? 'page' : undefined}>
                          {contents}
                        </Link>
                      ) : (
                        <a
                          href={href}
                          target={newTab ? '_blank' : undefined}
                          rel={newTab ? 'noopener noreferrer' : undefined}
                          aria-label={label}
                        >
                          {contents}
                        </a>
                      )}
                    </Button>
                  </TooltipTrigger>
                </motion.div>
                <TooltipContent side="bottom" className="text-xs">{label}</TooltipContent>
              </Tooltip>
            )
          })}
        </TooltipProvider>
      </motion.div>
    </div>
  )
}
