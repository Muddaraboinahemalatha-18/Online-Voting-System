
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import StatCard from '../components/StatCard.jsx'
import ConstituencySelect from '../components/ConstituencySelect.jsx'
import PartyBadge from '../components/PartyBadge.jsx'
import { useElection } from '../context/ElectionContext.jsx'
import {
  getConstituency,
  REGISTERED_VOTERS,
  REGISTERED_VOTERS_PER_SEAT,
  STATE_NAME,
} from '../data/candidates'

export default function Results() {
  const { tallyFor, resetDemo } = useElection()
  const location = useLocation()

  const justVoted = location.state?.justVoted

  const [seatId, setSeatId] = useState(
    justVoted?.seatId || location.state?.seatId || 'all'
  )

  const tally = tallyFor(seatId)

  const totalVotes = tally.reduce((sum, p) => sum + p.votes, 0)

  const registered =
    seatId === 'all' ? REGISTERED_VOTERS : REGISTERED_VOTERS_PER_SEAT

  const turnout = Math.min(
    100,
    Math.round((totalVotes / registered) * 100)
  )

  const sorted = [...tally].sort((a, b) => b.votes - a.votes)

  const fmt = (n) => n.toLocaleString('en-IN')

  const label =
    seatId === 'all'
      ? `${STATE_NAME} (state-wide)`
      : getConstituency(seatId).name

  return (
    <>
      <PageHeader
        title="Election Results"
        subtitle={`Live party-wise vote count for ${STATE_NAME}.`}
      />

      <section className="section-padding">
        <div className="container">

          {/* VOTE SUCCESS MESSAGE */}
          {justVoted && (
            <div className="alert alert-success text-center result-success" role="status">
              <i
                className="bi bi-check-circle-fill"
                aria-hidden="true"
              ></i>{' '}

              Thank you! Your vote for{' '}

              <strong>
                {justVoted.name} ({justVoted.party})
              </strong>{' '}

              in <strong>{justVoted.seat}</strong> has been counted.{' '}

              {justVoted.party} votes increased by 1.
            </div>
          )}

          {/* CONSTITUENCY FILTER */}
          <div className="row justify-content-center mb-4">
            <div className="col-12 col-md-8 col-lg-6">
              <ConstituencySelect
                value={seatId}
                onChange={setSeatId}
                includeAll
              />
            </div>
          </div>

          {/* RESULTS HEADING */}
          <div className="section-title mt-4">
            <h2>Results: {label}</h2>
            <p>Sample voting statistics</p>
          </div>

          {/* STATISTICS */}
          <div className="row g-4 mb-5">
            <StatCard
              icon="bi-people-fill"
              value={fmt(registered)}
              label="Registered Voters (Demo)"
            />

            <StatCard
              icon="bi-check-circle-fill"
              value={fmt(totalVotes)}
              label="Votes Polled"
            />

            <StatCard
              icon="bi-percent"
              value={`${turnout}%`}
              label="Turnout"
            />
          </div>

          {/* PARTY-WISE RESULTS */}
          <div className="results-list">
            {sorted.map((p, i) => {
              const pct = totalVotes
                ? Math.round((p.votes / totalVotes) * 100)
                : 0

              return (
                <div
                  className="result-box result-item"
                  key={p.id}
                >

                  {/* CANDIDATE PHOTO */}
                  <img
                    src={p.photo}
                    alt=""
                    className="vote-avatar flex-shrink-0"
                    loading="lazy"
                  />

                  {/* CANDIDATE INFORMATION */}
                  <div className="result-details">

                    <div className="result-top">

                      <div className="result-candidate-info">
                        <h5 className="mb-1 result-candidate-name">
                          {p.name}{' '}
                          <PartyBadge party={p} />

                          {i === 0 && (
                            <span className="badge leading-badge ms-2">
                              <i
                                className="bi bi-trophy-fill"
                                aria-hidden="true"
                              ></i>{' '}
                              Leading
                            </span>
                          )}
                        </h5>

                        <p className="text-secondary mb-0">
                          {p.party}
                        </p>
                      </div>

                      {/* VOTE COUNT */}
                      <div className="result-vote-count">
                        <span className="fw-bold d-block">
                          {fmt(p.votes)} votes
                        </span>

                        {p.addedVotes > 0 && (
                          <small className="text-success fw-semibold">
                            +{p.addedVotes} cast here
                          </small>
                        )}
                      </div>

                    </div>

                    {/* PROGRESS BAR */}
                    <div
                      className="progress mt-2"
                      role="progressbar"
                      aria-label={`${p.short} vote share`}
                      aria-valuenow={pct}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    >
                      <div
                        className="progress-bar"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: p.color,
                          color: p.textColor,
                        }}
                      >
                        {pct}%
                      </div>
                    </div>

                  </div>
                </div>
              )
            })}
          </div>

          {/* DEMO NOTICE */}
          <div className="demo-notice text-center mt-4">
            Fictional sample results for an academic project. Not official Election Commission data.
          </div>

          {/* ACTION BUTTONS */}
          <div className="result-actions d-flex flex-wrap gap-2 justify-content-center mt-4">

            <Link to="/" className="btn-main">
              <i className="bi bi-house" aria-hidden="true"></i>{' '}
              Back to Home
            </Link>

            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => {
                if (window.confirm('Reset all demo votes and logout?')) {
                  resetDemo()
                }
              }}
            >
              <i
                className="bi bi-arrow-counterclockwise"
                aria-hidden="true"
              ></i>{' '}
              Reset Demo Data
            </button>

          </div>

        </div>
      </section>
    </>
  )
}
