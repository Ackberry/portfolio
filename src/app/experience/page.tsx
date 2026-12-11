
export const metadata = { title: 'Experience · Deep Akbari' }

const experience = [
  {
    company: 'Microsoft',
    period: 'May–Jul 2027 (planned)',
    focus: 'Incoming software engineering intern.',
  },
  {
    company: 'Fedcon',
    period: 'Feb 2026–Present',
    focus: 'Software engineering intern focused on speeding up contract processing, moving reporting to Google Cloud, and automating report validation.',
  },
  {
    company: 'CacheAI',
    period: 'Jul–Sep 2025',
    focus: 'Built Python pipelines to clean and match school data and used Gemini to score job candidates.',
  },
  {
    company: 'RARE Lab',
    period: 'May–Aug 2025',
    focus: 'Built the voice pipeline for Bloom, a social robot, connecting speech recognition, LLM responses, and text-to-speech.',
  },
  {
    company: 'University of South Florida',
    period: 'Expected May 2028',
    focus: 'Studying computer science.',
  },
]

export default function ExperiencePage() {
  return (
    <main className="inner-page">
      <h1>Experience</h1>
      <ul className="inner-list">
        {experience.map(({ company, period, focus }) => (
          <li key={company}>
            <div>
              <h2>{company}</h2>
              <p className="experience-period">{period}</p>
            </div>
            <p>{focus}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
