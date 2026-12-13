
import { Link } from 'react-router-dom'
import StatCard from '../components/StatCard.jsx'
import { useElection } from '../context/ElectionContext.jsx'
import { REGISTERED_VOTERS, constituencies, parties } from '../data/candidates'

const features = [
  {
    icon: 'bi-person-plus',
    title: 'Voter Sign Up',
    text: 'Create your voter account first, then log in to cast your vote.',
    to: '/signup',
    cta: 'Sign Up',
  },
  {
    icon: 'bi-people',
    title: 'Candidate List',
    text: 'View TDP, YSRCP, Janasena and BJP candidates by constituency.',
    to: '/candidates',
    cta: 'View Candidates',
  },
  {
    icon: 'bi-bar-chart',
    title: 'Election Results',
    text: 'Explore sample election results in a simple layout.',
    to: '/results',
    cta: 'View Results',
  },
]

export default function Home() {
  const { totalVotes, voter } = useElection()

  const turnout = Math.min(
    100,
    Math.round((totalVotes / REGISTERED_VOTERS) * 100)
  )

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-12 col-lg-7 text-center text-lg-start">
              <h1>
                Your Vote, Your Voice,
                <br /> Your Future!
              </h1>

              <p className="mt-3">
                Welcome to the Online Voting System. Explore candidates, learn about the
                voting process and experience a simple digital election interface.
              </p>

              <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-lg-start mt-3">
                <Link
                  to={voter ? '/vote' : '/signup'}
                  className="btn-orange"
                >
                  {voter ? 'Cast Your Vote' : 'Get Started'}{' '}
                  <i className="bi bi-arrow-right" aria-hidden="true"></i>
                </Link>

                <Link
                  to={voter ? '/candidates' : '/signup'}
                  state={!voter ? { from: '/candidates' } : undefined}
                  className="btn btn-outline-light btn-hero-outline"
                >
                  View Candidates
                </Link>
              </div>
            </div>

            <div className="col-12 col-lg-5 text-center mt-4 mt-lg-0">
              <i
                className="bi bi-person-check-fill hero-icon"
                aria-hidden="true"
              ></i>
            </div>

          </div>
        </div>
      </section>

      {/* ELECTION DASHBOARD */}
      <section className="section-padding">
        <div className="container">

          <div className="section-title">
            <h2>Election Dashboard</h2>
            <p>Overview of our sample election portal</p>
          </div>

          <div className="row g-4">
            <StatCard
              icon="bi-people-fill"
              value={REGISTERED_VOTERS.toLocaleString('en-IN')}
              label="Registered Voters (Demo)"
            />

            <StatCard
              icon="bi-person-badge"
              value={`${parties.length} / ${constituencies.length}`}
              label="Parties / AP Constituencies"
            />

            <StatCard
              icon="bi-bar-chart-fill"
              value={`${turnout}%`}
              label="Sample Participation"
            />
          </div>

        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="section-padding bg-white">
        <div className="container">

          <div className="section-title">
            <h2>Our Features</h2>
            <p>Explore the different sections of our voting portal</p>
          </div>

          <div className="row g-4">
            {features.map((f) => (
              <div
                className="col-12 col-md-6 col-lg-4"
                key={f.title}
              >
                <div className="custom-card text-center h-100">

                  <i
                    className={`bi ${f.icon} card-icon`}
                    aria-hidden="true"
                  ></i>

                  <h4>{f.title}</h4>

                  <p>{f.text}</p>

                  <Link
                    to={
                      voter || f.to === '/signup'
                        ? f.to
                        : '/signup'
                    }
                    state={
                      !voter && f.to !== '/signup'
                        ? { from: f.to }
                        : undefined
                    }
                    className="btn-main"
                  >
                    {f.cta}
                  </Link>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  )
}
