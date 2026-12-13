export default function StatCard({ icon, value, label }) {
  return (
    <div className="col-12 col-sm-6 col-md-4">
      <div className="stat-card h-100">
        <i
          className={`bi ${icon} card-icon`}
          aria-hidden="true"
        ></i>

        <h2>{value}</h2>

        <p className="mb-0">{label}</p>
      </div>
    </div>
  )
}
