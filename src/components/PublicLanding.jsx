import { useState } from 'react'
import './PublicLanding.css'
import GoogleSignIn from './GoogleSignIn'

const featureIcons = {
  'Study notes': (
    <>
      <path d="M12 7v14M3 4h4a5 5 0 0 1 5 3 5 5 0 0 1 5-3h4v15h-4a5 5 0 0 0-5 2 5 5 0 0 0-5-2H3z" />
    </>
  ),
  'Past papers': (
    <>
      <path d="M6 3h8l5 5v13H6zM14 3v6h5M9 13h7M9 17h7" />
    </>
  ),
  'Smart exams': (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4V2h6v2M9 12l2 2 4-4M9 17h6" />
    </>
  ),
  'Clinical learning': (
    <>
      <path d="M5 3v5a5 5 0 0 0 10 0V3M3 3h4M13 3h4M10 13v3a5 5 0 0 0 10 0v-2" />
      <circle cx="20" cy="12" r="2" />
    </>
  ),
  'Progress tracking': (
    <>
      <path d="M3 3v18h18M8 16v-4M13 16V8M18 16V5" />
    </>
  ),
  'Study planner': (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M7 2v6M17 2v6M3 10h18M8 15h2M14 15h2" />
    </>
  )
}

function FeatureIcon({ title }) {
  return (
    <svg viewBox="0 0 24 24"
      width="23" height="23"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      {featureIcons[title]}
    </svg>
  )
}

const features = [
  {
    title: 'Study notes',
    desc: 'Structured revision materials for every nursing level.'
  },
  {
    title: 'Past papers',
    desc: 'Examination papers organized by course and institution.'
  },
  {
    title: 'Smart exams',
    desc: 'Practise MCQs, CATs and mock examinations.'
  },
  {
    title: 'Clinical learning',
    desc: 'Develop clinical reasoning and practical skills.'
  },
  {
    title: 'Progress tracking',
    desc: 'Monitor your learning and revision milestones.'
  },
  {
    title: 'Study planner',
    desc: 'Organize your revision and examination preparation.'
  }
]

const samples = [
  {
    question: 'Which assessment takes priority in a patient with acute respiratory distress?',
    options: ['Nutritional status', 'Airway patency', 'Bowel sounds', 'Sleep pattern'],
    correct: 1,
    explanation: 'Airway assessment takes priority under the ABC emergency assessment approach.'
  },
  {
    question: 'What is the most effective routine measure for reducing transmission of infection during patient care?',
    options: ['Hand hygiene', 'Routine antibiotics', 'Bed rest', 'Vitamin supplements'],
    correct: 0,
    explanation: 'Appropriate hand hygiene reduces transmission of microorganisms between patients, healthcare workers and the environment.'
  },
  {
    question: 'Which hormone primarily lowers blood glucose concentration?',
    options: ['Glucagon', 'Adrenaline', 'Insulin', 'Cortisol'],
    correct: 2,
    explanation: 'Insulin promotes glucose uptake in insulin-sensitive tissues and reduces hepatic glucose production.'
  },
  {
    question: 'Exclusive breastfeeding is generally recommended for the first how many months of life?',
    options: ['Two months', 'Four months', 'Nine months', 'Six months'],
    correct: 3,
    explanation: 'WHO recommends exclusive breastfeeding for the first six months, followed by appropriate complementary feeding with continued breastfeeding.'
  },
  {
    question: 'Incidence measures which aspect of disease occurrence?',
    options: ['New cases arising in a specified period', 'All existing cases', 'Deaths only', 'Hospital admissions only'],
    correct: 0,
    explanation: 'Incidence describes new cases occurring in a population at risk over a specified period.'
  }
]

export default function PublicLanding({ onLogin, onRegister, googleEnabled = false }) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answer, setAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = samples[questionIndex]

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant' : 'smooth',
      block: 'start'
    })
  }

  function choose(index) {
    if (answer !== null) return
    setAnswer(index)
    if (index === question.correct) {
      setScore(value => value + 1)
    }
  }

  function next() {
    if (answer === null) return
    if (questionIndex === samples.length - 1) {
      setFinished(true)
      return
    }
    setQuestionIndex(value => value + 1)
    setAnswer(null)
  }

  function restart() {
    setQuestionIndex(0)
    setScore(0)
    setAnswer(null)
    setFinished(false)
  }

  return (
    <main className="pl3-page">
      <header className="pl3-header">
        <a className="pl3-brand" href="/">
          <img src="/periak-icon.svg" alt="" width="34" height="34" />
          <strong>PERIAK</strong>
        </a>

        <nav className="pl3-nav" aria-label="Public navigation">
          <a
            className="pk-header-resource"
            href="/nursing-resources"
          >
            Resources
          </a>

          <button className="pl3-link-btn" onClick={onLogin}>
            Log in
          </button>
          <button className="pl3-primary-btn" onClick={onRegister}>
            Join free
          </button>
          {googleEnabled && (
            <div className="pl3-google-wrap">
              <GoogleSignIn showDivider={false} />
            </div>
          )}
        </nav>
      </header>

      <section className="pl3-hero">

        <div className="pk-editorial-copy">

          <span className="pk-editorial-kicker">
            NURSING EDUCATION
          </span>

          <h1>
            YOUR FUTURE
            <span>IN NURSING.</span>
          </h1>

          <p className="pl3-intro">
            Everything you need to study, practise and prepare
            for your nursing examinations.
          </p>

          <div className="pl3-actions">

            <button
              className="pl3-primary-btn"
              onClick={onRegister}
            >
              Get started
              <span aria-hidden="true">→</span>
            </button>

            <button
              className="pl3-secondary-btn"
              onClick={() => scrollTo('pl3-preview')}
            >
              Try a question
            </button>

          </div>

          <div className="pk-programmes">
            <span>Certificate</span>
            <span>Diploma</span>
            <span>BSc Nursing</span>
          </div>

        </div>

        <div className="pk-editorial-portrait">

          <div className="pk-portrait-arch" aria-hidden="true" />

          <div className="pk-orbit-ring" aria-hidden="true" />

          <span
            className="pk-floating-symbol pk-symbol-one"
            aria-hidden="true"
          >
            +
          </span>

          <span
            className="pk-floating-symbol pk-symbol-two"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24"
              width="25" height="25"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round">
              <path d="M2 12h5l3-7 4 14 3-7h5" />
            </svg>
          </span>

          <img
            src="/images/periak-portrait-a.webp"
            alt="Healthcare professional in medical scrubs"
            className="pk-signature-photo"
            width="609"
            height="1100"
            fetchPriority="high"
            decoding="async"
            onError={event => {
              if (!event.currentTarget.dataset.fallback) {
                event.currentTarget.dataset.fallback = 'true'
                event.currentTarget.src =
                  '/images/periak-portrait-b.webp'
              }
            }}
          />

        </div>

        <aside
          className="pk-editorial-details"
          aria-label="Learning benefits"
        >
          <div className="pk-detail-card">
            <FeatureIcon title="Study notes" />
            <strong>Free study notes</strong>
            <span>Start learning at no cost.</span>
          </div>

          <div className="pk-detail-card">
            <FeatureIcon title="Smart exams" />
            <strong>Exam-focused</strong>
            <span>Practise with explained answers.</span>
          </div>
        </aside>

      </section>

      <section className="pl3-section">

        <h2>Your learning toolkit</h2>

        <div className="pl3-feature-grid">
          {features.map(feature => (
            <article key={feature.title} className="pl3-feature-card">
              <div className="pl3-feature-icon">
                <FeatureIcon title={feature.title} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>

            </article>
          ))}
        </div>
      </section>

      <section className="pl3-section" id="pl3-preview">
        <span className="pl3-eyebrow">TEST YOUR KNOWLEDGE</span>
        <h2>Try a question</h2>
        <p className="pl3-section-copy">
          Test your knowledge with five sample questions.
        </p>

        <div className="pl3-quiz-shell">
          <div className="pl3-quiz-card">
            {finished ? (
              <div className="pl3-quiz-result">
                <h3>Sample revision complete</h3>
                <strong>{score} / {samples.length}</strong>
                <p>Continue your nursing revision with PERIAK.</p>
                <div className="pl3-quiz-actions">
                  <button className="pl3-primary-btn" onClick={onRegister}>
                    Create account
                  </button>
                  <button className="pl3-secondary-btn" onClick={restart}>
                    Try again
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="pl3-quiz-top">
                  <small>Question {questionIndex + 1} of {samples.length}</small>
                  <small>Sample exam mode</small>
                </div>

                <progress
                  value={questionIndex + 1}
                  max={samples.length}
                  aria-label="Sample quiz progress"
                />

                <h3>{question.question}</h3>

                <div className="pl3-options">
                  {question.options.map((option, i) => (
                    <button
                      key={option}
                      disabled={answer !== null}
                      className={
                        answer === null ? '' :
                        i === question.correct ? 'pl3-correct' :
                        i === answer ? 'pl3-incorrect' : ''
                      }
                      onClick={() => choose(i)}
                    >
                      {String.fromCharCode(65 + i)}. {option}
                    </button>
                  ))}
                </div>

                {answer !== null && (
                  <div className="pl3-feedback" role="status">
                    <strong>
                      {answer === question.correct
                        ? 'Correct answer'
                        : 'Learning point'}
                    </strong>
                    <p>{question.explanation}</p>
                    <button className="pl3-primary-btn" onClick={next}>
                      {questionIndex === samples.length - 1
                        ? 'View result'
                        : 'Next question'}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      <section className="pl3-section pl3-about">
        <h2>Built for nursing education</h2>
        <p>
          PERIAK is an independent nursing learning platform supporting academic revision
          and examination preparation.
        </p>
        <p>
          Never enter identifiable patient information.
          It is not a university, licensing authority or substitute for professional
          clinical judgment. Always cross-check learning materials with your curriculum,
          textbooks and applicable guidelines.
        </p>
      </section>

      <footer className="pl3-footer">
        <div>
          <strong>PERIAK</strong>
          <p>Learn. Practise. Excel.</p>
        </div>

        <nav aria-label="Legal and support">
          <a href="/nursing-resources">Nursing resources</a>
          <a href="/about">About PERIAK</a>
          <a href="/terms">Terms of Service</a>
          <a href="/privacy">Privacy policy</a>
          <a href="/delete-account">Account deletion</a>
          <a href="mailto:periaksupport@gmail.com">Contact support</a>
          <a
            href="https://www.pexels.com/photo/confident-young-healthcare-professional-portrait-32115962/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Alternative photo credit
          </a>

          <a href="https://www.pexels.com/photo/a-doctor-wearing-scrubs-8460157/"
             target="_blank" rel="noopener noreferrer">Photo credit</a>

        </nav>

        <small>© 2026 PERIAK</small>
      </footer>
    </main>
  )
}
