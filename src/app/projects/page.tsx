import { projects } from '../data/projects'

export const metadata = { title: 'Projects · Deep Akbari' }

export default function ProjectsPage() {
  return (
    <main className="inner-page">
      <h1>Projects</h1>
      <ul className="inner-list">
        {projects.map(([name, summary, href]) => {
          const isPortfolio = name === 'This Website'
          const title = isPortfolio ? 'Portfolio' : name
          return (
            <li key={name}>
              <h2>{href ? <a href={href}>{title}</a> : title}</h2>
              <p>
                {isPortfolio ? (
                  <>Personal portfolio with a home animation adapted from <a href="https://github.com/Desmosy/ranch-component/tree/main/components/tokenfall">Tokenfall by Koshish</a>.</>
                ) : summary}
              </p>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
