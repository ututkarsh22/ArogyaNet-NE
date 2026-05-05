import Counter from '../Counter';

const StatCard = ({ icon, label, value, bgColor, color, onClick = null }) => {
  const Icon = icon;

  const handleClick = () => {
    if (onClick) onClick();
  };

  return (
    <div
      className="glass-panel card stat-card"
      onClick={handleClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <div className="stat-icon" style={{ background: bgColor, color }}>
        <Icon size={32} />
      </div>
      <div>
        <div className="stat-value">
          <Counter from={0} to={value} />
        </div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
};

export default StatCard;
