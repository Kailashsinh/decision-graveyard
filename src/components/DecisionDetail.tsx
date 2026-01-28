import { useParams, useNavigate } from 'react-router-dom';
import { useDecisionStore } from '../store/decisionStore';

const DecisionDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getDecision } = useDecisionStore();
  
  const decision = id ? getDecision(id) : undefined;

  if (!decision) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Decision not found.</p>
          <button
            onClick={() => navigate('/graveyard')}
            className="text-secondary-foreground hover:text-foreground transition-colors"
          >
            Return to Graveyard
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="grain-overlay" />
      
      <div className="max-w-xl mx-auto px-6 py-16">
        <button
          onClick={() => navigate('/graveyard')}
          className="text-muted-foreground text-sm hover:text-foreground transition-colors mb-12"
        >
          ← Back to Graveyard
        </button>

        <article className="space-y-8">
          {/* Date */}
          <p className="text-muted-foreground text-sm">
            {formatDate(decision.createdAt)}
          </p>

          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-medium text-foreground tracking-wide leading-relaxed">
            {decision.title}
          </h1>

          {/* Outcome */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Outcome:</span>
            <span
              className={`text-sm uppercase tracking-wider px-3 py-1 rounded-sm ${
                decision.outcome === 'regret'
                  ? 'text-regret bg-regret/10 border border-regret/30'
                  : decision.outcome === 'success'
                  ? 'text-secondary-foreground bg-secondary border border-border'
                  : 'text-muted-foreground bg-muted border border-border'
              }`}
            >
              {decision.outcome}
            </span>
          </div>

          {/* Context */}
          {decision.context && (
            <div>
              <h2 className="text-sm text-muted-foreground mb-3">Context</h2>
              <p className="text-secondary-foreground leading-relaxed">
                {decision.context}
              </p>
            </div>
          )}

          {/* Ignored Signals */}
          {decision.ignoredSignals.length > 0 && (
            <div>
              <h2 className="text-sm text-muted-foreground mb-3">Signals Ignored</h2>
              <div className="flex flex-wrap gap-2">
                {decision.ignoredSignals.map((signal) => (
                  <span key={signal} className="signal-chip">
                    {signal}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Divider */}
          <div className="border-t border-border pt-8 mt-12">
            <p className="text-muted-foreground text-sm italic">
              This decision is recorded. It will not be forgotten.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
};

export default DecisionDetail;
