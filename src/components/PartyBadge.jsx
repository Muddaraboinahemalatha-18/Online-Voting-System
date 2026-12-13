export default function PartyBadge({ party }) {
  return (
    <span
      className="party-badge"
      style={{
        backgroundColor: party.color,
        color: party.textColor,
      }}
      title={`${party.party} — symbol: ${party.symbol}`}
    >
      <i
        className={`bi ${party.symbolIcon}`}
        aria-hidden="true"
      ></i>{' '}
      {party.short}
    </span>
  )
}
