
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import ConstituencySelect from '../components/ConstituencySelect.jsx'
import PartyBadge from '../components/PartyBadge.jsx'
import { useElection } from '../context/ElectionContext.jsx'
import { getConstituency, parties, STATE_NAME } from '../data/candidates'

export default function Candidates() {
  const { constituency, setConstituency } = useElection()
  const seat = getConstituency(constituency)

  return (
    <>
      {/* PAGE HEADER */}
      <PageHeader
        title={`${STATE_NAME} Candidates`}
        subtitle="Choose a constituency to see the parties and leaders on the ballot."
      />

      <section className="section-padding">
        <div className="container">

          {/* CONSTITUENCY SELECT */}
          <div className="row justify-content-center mb-4">
            <div className="col-12 col-md-8 col-lg-6">
              <ConstituencySelect
                value={constituency}
                onChange={setConstituency}
              />
            </div>
          </div>

          {/* SELECTED CONSTITUENCY */}
          <h2 className="h4 text-center mb-4">
            Candidates in{' '}
            <span className="text-primary">{seat.name}</span>{' '}
            <small className="text-secondary">
              ({seat.district})
            </small>
          </h2>

          {/* CANDIDATE CARDS */}
          <div className="row g-4">
            {parties.map((p) => (
              <div
                className="col-12 col-sm-6 col-lg-3"
                key={p.id}
              >
                <div
                  className="candidate-card h-100"
                  style={{ borderTop: `5px solid ${p.color}` }}
                >

                  <img
                    src={p.photo}
                    alt={`Photo of ${p.name}`}
                    loading="lazy"
                    className="leader-photo"
                  />

                  <h4>{p.name}</h4>

                  <p className="party-name mb-2">
                    {p.party}
                  </p>

                  <PartyBadge party={p} />

                  <p className="small text-secondary mt-2 mb-3">
                    Symbol: {p.symbol}
                  </p>

                  {p.homeSeat === seat.id && (
                    <p className="home-seat">
                      <i
                        className="bi bi-star-fill"
                        aria-hidden="true"
                      ></i>{' '}
                      Home constituency
                    </p>
                  )}

                  <Link
                    to="/vote"
                    state={{ selected: p.id }}
                    className="btn-main mt-auto"
                  >
                    Vote {p.short}
                  </Link>

                </div>
              </div>
            ))}
          </div>

          {/* DEMO NOTICE */}
          <p className="demo-notice text-center mt-4">
            Academic demo: party leaders are shown as the face of each party in every
            constituency. Photos from Wikimedia Commons (Government of India / GODL).
          </p>

        </div>
      </section>
    </>
  )
}
