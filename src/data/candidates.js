export const STATE_NAME = 'Andhra Pradesh'

export const parties = [
  {
    id: 'tdp',
    party: 'Telugu Desam Party',
    short: 'TDP',
    name: 'N. Chandrababu Naidu',
    photo: '/leaders/naidu.jpg',
    symbol: 'Bicycle',
    symbolIcon: 'bi-bicycle',
    color: '#f5c400',
    textColor: '#1f2937',
    homeSeat: 'kuppam',
  },
  {
    id: 'ysrcp',
    party: 'YSR Congress Party',
    short: 'YSRCP',
    name: 'Y. S. Jagan Mohan Reddy',
    photo: '/leaders/jagan.jpg',
    symbol: 'Ceiling Fan',
    symbolIcon: 'bi-fan',
    color: '#1565c0',
    textColor: '#ffffff',
    homeSeat: 'pulivendula',
  },
  {
    id: 'jsp',
    party: 'Jana Sena Party',
    short: 'JANASENA',
    name: 'Pawan Kalyan',
    photo: '/leaders/pawan.jpg',
    symbol: 'Glass Tumbler',
    symbolIcon: 'bi-cup-straw',
    color: '#d7182a',
    textColor: '#ffffff',
    homeSeat: 'pithapuram',
  },
  {
    id: 'bjp',
    party: 'Bharatiya Janata Party',
    short: 'BJP',
    name: 'Narendra Modi',
    photo: '/leaders/modi.jpg',
    symbol: 'Lotus',
    symbolIcon: 'bi-flower1',
    color: '#ff8a00',
    textColor: '#1f2937',
    homeSeat: null,
  },
]

export const constituencies = [
  { id: 'kuppam', name: 'Kuppam', district: 'Chittoor' },
  { id: 'pulivendula', name: 'Pulivendula', district: 'YSR Kadapa' },
  { id: 'pithapuram', name: 'Pithapuram', district: 'Kakinada' },
  { id: 'mangalagiri', name: 'Mangalagiri', district: 'Guntur' },
  { id: 'vizag-east', name: 'Visakhapatnam East', district: 'Visakhapatnam' },
  { id: 'vijayawada-central', name: 'Vijayawada Central', district: 'NTR' },
  { id: 'tirupati', name: 'Tirupati', district: 'Tirupati' },
  { id: 'nellore-city', name: 'Nellore City', district: 'Nellore' },
  { id: 'rajahmundry-city', name: 'Rajahmundry City', district: 'East Godavari' },
  { id: 'kurnool', name: 'Kurnool', district: 'Kurnool' },
]

export const REGISTERED_VOTERS_PER_SEAT = 1000
export const REGISTERED_VOTERS = REGISTERED_VOTERS_PER_SEAT * constituencies.length

function seededVotes(seatId, partyId) {
  const key = `${seatId}:${partyId}`
  let hash = 0
  for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) % 9973
  return 60 + (hash % 140)
}

export const baseVotes = Object.fromEntries(
  constituencies.flatMap((seat) =>
    parties.map((p) => [
      `${seat.id}:${p.id}`,
      seededVotes(seat.id, p.id) + (p.homeSeat === seat.id ? 120 : 0),
    ]),
  ),
)

export const getParty = (id) => parties.find((p) => p.id === id)
export const getConstituency = (id) => constituencies.find((c) => c.id === id)
