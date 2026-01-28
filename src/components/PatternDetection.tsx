import { useNavigate } from 'react-router-dom';
import { useDecisionStore } from '../store/decisionStore';
import BottomNav from './BottomNav';

const PatternDetection = () => {
  const navigate = useNavigate();
  const { getPatterns, decisions } = useDecisionStore();
  
  const patterns = getPatterns();
  const regretCount = decisions.filter((d) => d.outcome === 'regret').length;

  return (
    <div className="min-h-screen bg-background pb-20 sm:pb-0">
      <div className="grain-overlay" />
      
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <button
          onClick={() => navigate('/graveyard')}
          className="text-muted-foreground text-sm hover:text-foreground transition-colors mb-8 sm:mb-12"
        >
          ← Back to Graveyard
        </button>

        <h1 className="text-xl sm:text-2xl font-medium text-foreground tracking-wide mb-2">
          Recurring Mistakes
        </h1>
        <p className="text-muted-foreground text-sm mb-8 sm:mb-12">
          Patterns detected across {regretCount} regretted decision{regretCount !== 1 ? 's' : ''}.
        </p>

        {patterns.length === 0 ? (
          <div className="text-center py-12 sm:py-16">
            <p className="text-muted-foreground mb-4">
              No recurring patterns detected yet.
            </p>
            <p className="text-sm text-muted-foreground">
              Patterns appear when the same signal is ignored in multiple regretted decisions.
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-12">
              <h2 className="text-sm text-muted-foreground mb-4">
                Most repeated ignored signals:
              </h2>
              
              {patterns.map((pattern, index) => (
                <div
                  key={pattern.signal}
                  className="flex items-center justify-between p-3 sm:p-4 bg-card border border-border rounded-sm opacity-0 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                >
                  <span className="text-foreground capitalize text-sm sm:text-base">
                    {pattern.signal}
                  </span>
                  <span className="text-regret text-sm">
                    {pattern.count} time{pattern.count !== 1 ? 's' : ''}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-6 sm:pt-8">
              <p className="text-muted-foreground text-sm italic">
                These patterns have led to regret before.
              </p>
            </div>
          </>
        )}
      </div>
      
      <BottomNav />
    </div>
  );
};

export default PatternDetection;
