'use client'

import { BriefcaseBusiness, FileText, FolderGit2, Github, House, Linkedin, Mail } from 'lucide-react'
import { usePathname } from 'next/navigation'
import Dock from '@/components/ui/dock'

const items = [
  { icon: House, label: 'Home', href: '/' },
  { icon: FolderGit2, label: 'Projects', href: '/projects' },
  { icon: BriefcaseBusiness, label: 'Experience', href: '/experience' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/ackberry', newTab: true },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/deep-akbari', newTab: true },
  { icon: FileText, label: 'Résumé', href: 'https://drive.google.com/file/d/1W3QnKvnR0lLnqg_Zf3d3OeF_qdbHt6Xz/view?usp=sharing', newTab: true },
  { icon: Mail, label: 'Email', href: 'mailto:ackberrie@gmail.com' },
]

export default function PortfolioDock() {
  const pathname = usePathname()

  return (
    <nav aria-label="Portfolio shortcuts" className="fixed right-3 top-3 z-30 sm:right-6 sm:top-6">
      <Dock className="w-auto p-0" items={items} activeHref={pathname} />
    </nav>
  )
}
