'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Nav from '../components/Nav'
import ProjectList from '../components/ProjectList'
import OpenSourceList from '../components/OpenSourceList'
import { projects } from '../data/projects'

export default function ProjectsPage() {
  return (
    <main className="mini-site mini-site-top">
      <Nav />

      <section className="mini-shell" aria-labelledby="projects-title">
        <Link className="mini-back" href="/">
          <ArrowLeft aria-hidden="true" />
          back
        </Link>

        <div className="mini-page-head">
          <h1 id="projects-title">projects</h1>
        </div>

        <div className="mini-grid">
          <section className="mini-block" aria-label="All projects">
            <h2>all</h2>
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
