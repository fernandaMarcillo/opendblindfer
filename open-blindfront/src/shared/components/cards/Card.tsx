interface CardProps {
  title: string;
  color: string;
  onClick?: () => void;
}

export default function Card({ title, color, onClick }: CardProps) {
  return (
    <button
      className="card"
      style={{ background: color }}
      onClick={onClick}
      aria-label={title}
    >
      {title}
    </button>
  );
}
