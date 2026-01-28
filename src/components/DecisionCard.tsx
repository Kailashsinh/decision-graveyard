import { Decision } from '../store/decisionStore';

interface DecisionCardProps {
  decision: Decision;
  onClick: () => void;
}

const DecisionCard = ({ decision, onClick }: DecisionCardProps) => {
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <button
      onClick={onClick}
      className={`tombstone-card w-full text-left p-5 ${
        decision.outcome === 'regret' ? 'regret' : ''
      }`}
    >
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-muted-foreground mb-2">
            {formatDate(decision.createdAt)}
          </p>
          <h3 className="text-foreground font-medium truncate">
            {decision.title}
          </h3>
        </div>
        
        <span
          className={`text-xs uppercase tracking-wider px-2 py-1 rounded-sm ${
            decision.outcome === 'regret'
              ? 'text-regret bg-regret/10'
              : decision.outcome === 'success'
              ? 'text-secondary-foreground bg-secondary'
              : 'text-muted-foreground bg-muted'
          }`}
        >
          {decision.outcome}
        </span>
      </div>
    </button>
  );
};

export default DecisionCard;
