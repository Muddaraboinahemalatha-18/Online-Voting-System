export default function PageHeader({ title, subtitle }) {
  return (
    <section className="page-header">
      <div className="container">
        <h1 className="page-heading">{title}</h1>

        {subtitle && (
          <p className="page-subtitle text-secondary mb-0">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
