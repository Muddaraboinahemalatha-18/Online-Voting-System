import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { baseVotes, constituencies, parties } from '../data/candidates'

const ElectionContext = createContext(null)

const STORAGE_KEY = 'evote-ap-state-v2'

const initialState = {
  voter: null,
  constituency: constituencies[0].id,
  votes: {},
  ballots: {},
  users: {},
}

const normalizeId = (id) => id.trim().toUpperCase()

async function hashPassword(id, password) {
  const data = new TextEncoder().encode(`${id}:${password}`)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...initialState, ...JSON.parse(raw) } : initialState
  } catch {
    return initialState
  }
}

export function ElectionProvider({ children }) {
  const [state, setState] = useState(loadState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const value = useMemo(() => {
    const votesFor = (seatId, partyId) => {
      const key = `${seatId}:${partyId}`
      return baseVotes[key] + (state.votes[key] || 0)
    }

    const tallyFor = (seatId) =>
      parties.map((p) => ({
        ...p,
        votes:
          seatId === 'all'
            ? constituencies.reduce((sum, s) => sum + votesFor(s.id, p.id), 0)
            : votesFor(seatId, p.id),
        addedVotes:
          seatId === 'all'
            ? constituencies.reduce((sum, s) => sum + (state.votes[`${s.id}:${p.id}`] || 0), 0)
            : state.votes[`${seatId}:${p.id}`] || 0,
      }))

    const stateTally = tallyFor('all')
    const totalVotes = stateTally.reduce((sum, p) => sum + p.votes, 0)
    const ballot = state.voter ? state.ballots[state.voter.id] : null

    return {
      voter: state.voter,
      constituency: state.constituency,
      ballot,
      hasVoted: Boolean(ballot),
      tallyFor,
      totalVotes,
      setConstituency: (id) => setState((s) => ({ ...s, constituency: id })),
      isRegistered: (id) => Boolean(state.users[normalizeId(id)]),
      register: async ({ name, voterId, age, password }) => {
        const id = normalizeId(voterId)
        if (state.users[id]) return { ok: false, error: 'This Voter ID is already registered. Please log in.' }
        const passwordHash = await hashPassword(id, password)
        setState((s) => ({
          ...s,
          users: { ...s.users, [id]: { name: name.trim(), age: Number(age), passwordHash } },
        }))
        return { ok: true }
      },
      login: async (voterId, password) => {
        const id = normalizeId(voterId)
        const user = state.users[id]
        if (!user) return { ok: false, error: 'No account found for this Voter ID. Please sign up first.' }
        const passwordHash = await hashPassword(id, password)
        if (passwordHash !== user.passwordHash) return { ok: false, error: 'Incorrect password.' }
        setState((s) => ({ ...s, voter: { id, name: user.name } }))
        return { ok: true }
      },
      logout: () => setState((s) => ({ ...s, voter: null })),
      castVote: (seatId, partyId) =>
        setState((s) => {
          if (!s.voter || s.ballots[s.voter.id]) return s
          const key = `${seatId}:${partyId}`
          return {
            ...s,
            votes: { ...s.votes, [key]: (s.votes[key] || 0) + 1 },
            ballots: { ...s.ballots, [s.voter.id]: { seatId, partyId } },
          }
        }),
      resetDemo: () => setState((s) => ({ ...initialState, users: s.users })),
    }
  }, [state])

  return (
    <ElectionContext.Provider value={value}>{children}</ElectionContext.Provider>
  )
}

export function useElection() {
  const ctx = useContext(ElectionContext)
  if (!ctx) throw new Error('useElection must be used inside ElectionProvider')
  return ctx
}
