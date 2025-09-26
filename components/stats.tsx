

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string }>;
  trend?: 'up' | 'down' | 'neutral';
}

export function StatsCard({ title, value, icon: Icon, trend }: StatsCardProps) {
  return (
    <div className="stats-card">
      <div className="stats-header">
        <h3 className="stats-title">{title}</h3>
        <div className={`stats-trend ${trend || 'neutral'}`}>
          {trend === 'up' && <ArrowUpIcon className="trend-icon" />}
          {trend === 'down' && <ArrowDownIcon className="trend-icon" />}
        </div>
      </div>
      
      <div className="stats-value">{value}</div>
      
      <div className="stats-icon">
        <Icon className="icon" />
      </div>
    </div>
  );
}

// Composants d'icônes (à remplacer par vos propres icônes ou une librairie)
function ArrowUpIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
    </svg>
  );
}

function ArrowDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  );
}