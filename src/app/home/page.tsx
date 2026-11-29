'use client'

import { FileText, Github, Linkedin, Mail } from 'lucide-react'
import { GitHubCalendar } from 'react-github-calendar'
import Nav, { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from '../components/Nav'
import ExternalLink from '../components/ExternalLink'
import ProjectList from '../components/ProjectList'
import OpenSourceList from '../components/OpenSourceList'
import { projects } from '../data/projects'

export default function HomePage() {
  return (
    <main className="mini-site">
      <Nav />

      <section className="mini-shell mini-shell-split" aria-labelledby="intro">
        <div className="mini-intro-header">
          <div className="mini-intro-main">
            <h1 id="intro">deep akbari</h1>
            <p className="mini-line">software engineer intern @ fedcon. cs @ usf.</p>

            <nav className="mini-actions" aria-label="Links">
              <ExternalLink href={GITHUB_URL}><Github aria-hidden="true" />github</ExternalLink>
              <ExternalLink href={LINKEDIN_URL}><Linkedin aria-hidden="true" />linkedin</ExternalLink>
              <ExternalLink href={RESUME_URL}><FileText aria-hidden="true" />resume</ExternalLink>
              <a className="mini-link" href={`mailto:${EMAIL}`}>
                <Mail aria-hidden="true" />
                email
              </a>
            </nav>

            <div className="mini-grid">
              <section className="mini-block" aria-labelledby="now">
                <h2 id="now">now</h2>
                <p>building retrieval systems, backend tools, workflow agents, and full-stack apps.</p>
              </section>
            </div>
          </div>

          <div className="mini-intro-calendar">
            <ExternalLink className="mini-calendar-link" href={GITHUB_URL}>
              <Github aria-hidden="true" />
              @Ackberry
            </ExternalLink>
            <GitHubCalendar
              username="Ackberry"
              colorScheme="dark"
              blockSize={10}
              blockMargin={3}
              fontSize={12}
              theme={{
                dark: ['#171717', '#404040', '#737373', '#a3a3a3', '#f5f5f5'],
              }}
            />
          </div>
        </div>

        <div className="mini-split-sections">
          <section className="mini-block" aria-labelledby="work">
            <h2 id="work">work</h2>
            <ProjectList items={projects} />
          </section>

          <section className="mini-block" aria-labelledby="open-source">
            <h2 id="open-source">open source</h2>
            <OpenSourceList />
          </section>
        </div>
      </section>
    </main>
  )
}
