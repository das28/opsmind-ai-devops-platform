
export default function StatCard({
  title,
  value,
  icon: Icon,
  color = "#818cf8",
  description
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-title">{title}</span>

        <div
          className="stat-icon"
          style={{ color: color }}
        >
          <Icon size={24} />
        </div>
      </div>

      <h2 className="stat-value">{value}</h2>

      <p className="stat-description">
        {description}
      </p>
    </div>
  );
}
