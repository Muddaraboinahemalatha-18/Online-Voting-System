
import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import ConstituencySelect from '../components/ConstituencySelect.jsx'
import PartyBadge from '../components/PartyBadge.jsx'
import { useElection } from '../context/ElectionContext.jsx'
import { getConstituency, getParty, parties } from '../data/candidates'

export default function Vote() {
  const {
    voter,
    ballot,
    hasVoted,
    castVote,
    constituency,
    setConstituency,
  } = useElection()

  const location = useLocation()
  const navigate = useNavigate()

  const [selected, setSelected] = useState(location.state?.selected || '')
  const [confirming, setConfirming] = useState(false)
  const [error, setError] = useState('')

  if (!voter) {
    return <Navigate to="/login" replace state={{ from: '/vote' }} />
  }

  const seat = getConstituency(constituency)
  const chosen = getParty(selected)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!selected) {
      setError('Please select a party candidate before voting.')
      return
    }

    setError('')
    setConfirming(true)
  }

  const confirmVote = () => {
    castVote(seat.id, chosen.id)

    navigate('/results', {
      state: {
        justVoted: {
          party: chosen.short,
          name: chosen.name,
          seatId: seat.id,
          seat: seat.name,
        },
      },
    })
  }

  return (
    <>
      <PageHeader
        title="Cast Your Vote"
        subtitle="Pick your constituency, then select one party candidate."
      />

      <section className="section-padding">
        <div className="container">

          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">

              <div className="custom-card no-lift vote-card">

                {hasVoted ? (
                  <div className="text-center py-4">

                    <i
                      className="bi bi-patch-check-fill text-success voted-icon"
                      aria-hidden="true"
                    ></i>

                    <h3 className="mt-3">You have already voted</h3>

                    <p className="text-secondary">
                      Voter ID <strong>{voter.id}</strong> voted for{' '}
                      <strong>{getParty(ballot.partyId).short}</strong> in{' '}
                      <strong>{getConstituency(ballot.seatId).name}</strong>.
                    </p>

                    <Link
                      to="/results"
                      state={{ seatId: ballot.seatId }}
                      className="btn-main"
                    >
                      View Results
                    </Link>

                  </div>
                ) : (
                  <>
                    {/* CONSTITUENCY SELECTION */}
                    <div className="mb-4">
                      <ConstituencySelect
                        value={constituency}
                        onChange={setConstituency}
                      />
                    </div>

                    {/* BALLOT HEADING */}
                    <h3 className="text-center mb-4 vote-heading">
                      <i className="bi bi-ui-checks" aria-hidden="true"></i>{' '}
                      Ballot for {seat.name}
                    </h3>

                    <form onSubmit={handleSubmit}>
                      <fieldset>
                        <legend className="visually-hidden">
                          Party candidates in {seat.name}
                        </legend>

                        {/* CANDIDATE OPTIONS */}
                        {parties.map((p) => (
                          <label
                            key={p.id}
                            htmlFor={`cand-${p.id}`}
                            className={`vote-option${selected === p.id ? ' selected' : ''}`}
                            style={{ borderLeft: `6px solid ${p.color}` }}
                          >
                            <input
                              id={`cand-${p.id}`}
                              className="form-check-input mt-0 vote-radio"
                              type="radio"
                              name="candidate"
                              value={p.id}
                              checked={selected === p.id}
                              onChange={() => {
                                setSelected(p.id)
                                setError('')
                              }}
                            />

                            <img
                              src={p.photo}
                              alt=""
                              className="vote-avatar"
                              loading="lazy"
                            />

                            <span className="vote-candidate-details">
                              <strong className="d-block">{p.name}</strong>

                              <small className="text-secondary">
                                {p.party} · Symbol: {p.symbol}
                              </small>
                            </span>

                            <span className="vote-party-badge">
                              <PartyBadge party={p} />
                            </span>
                          </label>
                        ))}
                      </fieldset>

                      {/* ERROR MESSAGE */}
                      {error && (
                        <div className="alert alert-danger py-2" role="alert">
                          {error}
                        </div>
                      )}

                      {/* SUBMIT BUTTON */}
                      <div className="text-center mt-4">
                        <button type="submit" className="btn-main">
                          Vote{' '}
                          <i
                            className="bi bi-check-circle"
                            aria-hidden="true"
                          ></i>
                        </button>
                      </div>
                    </form>
                  </>
                )}

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CONFIRMATION POPUP */}
      {confirming && chosen && (
        <div
          className="confirm-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-title"
        >
          <div className="confirm-box">

            <img
              src={chosen.photo}
              alt=""
              className="confirm-avatar"
            />

            <h4 id="confirm-title">Confirm your vote</h4>

            <p className="text-secondary">
              You are voting for <strong>{chosen.name}</strong> ({chosen.short}) in{' '}
              <strong>{seat.name}</strong>. This cannot be changed later.
            </p>

            <div className="confirm-actions d-flex gap-2 justify-content-center">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setConfirming(false)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="btn-main"
                onClick={confirmVote}
                autoFocus
              >
                Confirm Vote
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  )
}
