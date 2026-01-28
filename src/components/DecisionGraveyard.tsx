import { useNavigate } from 'react-router-dom';
import { useDecisionStore } from '../store/decisionStore';
import DecisionCard from './DecisionCard';
import BottomNav from './BottomNav';

const DecisionGraveyard = () => {
  const navigate = useNavigate();
  const { decisions } = useDecisionStore();

  return (
    <div className="min-h-screen bg-background pb-20 sm:pb-0">
      <div className="grain-overlay" />
      
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8 sm:mb-12">
          <div>
            <h1 className="text-xl sm:text-2xl font-medium text-foreground tracking-wide">
              Decision Graveyard
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              {decisions.length} decision{decisions.length !== 1 ? 's' : ''} recorded
            </p>
          </div>
          
          <button
            onClick={() => navigate('/add')}
            className="btn-bury text-sm w-full sm:w-auto"
          >
            + New
          </button>
        </div>

        {/* Navigation - Desktop only */}
        <div className="hidden sm:flex gap-6 mb-12 border-b border-border pb-4 overflow-x-auto">
          <button
            className="text-foreground text-sm border-b border-foreground pb-1 whitespace-nowrap"
          >
            Decisions
          </button>
          <button
            onClick={() => navigate('/letters')}
            className="text-muted-foreground text-sm hover:text-secondary-foreground transition-colors whitespace-nowrap"
          >
            Letters
          </button>
          <button
            onClick={() => navigate('/losses')}
            className="text-muted-foreground text-sm hover:text-secondary-foreground transition-colors whitespace-nowrap"
          >
            Losses
          </button>
          <button
            onClick={() => navigate('/patterns')}
            className="text-muted-foreground text-sm hover:text-secondary-foreground transition-colors whitespace-nowrap"
          >
            Patterns
          </button>
        </div>

        {/* Decision List */}
        {decisions.length === 0 ? (
          <div className="text-center py-16 sm:py-20">
            <p className="text-muted-foreground mb-6">
              The graveyard is empty.
            </p>
            <button
              onClick={() => navigate('/add')}
              className="text-secondary-foreground hover:text-foreground transition-colors"
            >
              Record your first decision →
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {decisions.map((decision, index) => (
              <div
                key={decision.id}
                className="opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
              >
                <DecisionCard
                  decision={decision}
                  onClick={() => navigate(`/decision/${decision.id}`)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
      
      <BottomNav />
    </div>
  );
};

export default DecisionGraveyard;
