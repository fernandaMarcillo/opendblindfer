type Props = {
  title: string;
  description: string;
  onClick: () => void;
};

export default function DashboardCard({
  title,
  description,
  onClick,
}: Props) {
  return (
    <div
      className="dashboard-card"
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
    >
      <h2 className="dashboard-card-title">{title}</h2>
      <p className="dashboard-card-desc">{description}</p>
      <button className="dashboard-card-btn">Abrir →</button>
    </div>
  );
}
