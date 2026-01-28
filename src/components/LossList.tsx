import { useNavigate } from 'react-router-dom';
import { useLossStore } from '../store/lossStore';
import BottomNav from './BottomNav';

const LossList = () => {
  const navigate = useNavigate();
  const { losses } = useLossStore();

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-background pb-20 sm:pb-0">
      <div className="grain-overlay" />
      
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8 sm:mb-12">
          <div>
            <h1 className="text-xl sm:text-2xl font-medium text-foreground tracking-wide">
              Loss Log
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              {losses.length} loss{losses.length !== 1 ? 'es' : ''} recorded
            </p>
          </div>
          
          <button
            onClick={() => navigate('/losses/add')}
            className="btn-bury text-sm w-full sm:w-auto"
          >
            + Record
          </button>
        </div>

        {/* Navigation */}
        <div className="hidden sm:flex gap-6 mb-12 border-b border-border pb-4 overflow-x-auto">
          <button
            onClick={() => navigate('/graveyard')}
            className="text-muted-foreground text-sm hover:text-secondary-foreground transition-colors whitespace-nowrap"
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
            className="text-foreground text-sm border-b border-foreground pb-1 whitespace-nowrap"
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

        {/* Loss List */}
        {losses.length === 0 ? (
          <div className="text-center py-16 sm:py-20">
            <p className="text-muted-foreground mb-6">
              No losses recorded.
            </p>
            <button
              onClick={() => navigate('/losses/add')}
              className="text-secondary-foreground hover:text-foreground transition-colors"
            >
              Record your first loss →
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {losses.map((loss, index) => (
              <div
                key={loss.id}
                onClick={() => navigate(`/loss/${loss.id}`)}
                className="opacity-0 animate-fade-in cursor-pointer"
                style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
              >
                <div className="tombstone-card p-4 sm:p-5">
                  <div className="flex justify-between items-start gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-foreground font-medium text-sm sm:text-base truncate">
                        {loss.loss}
                      </p>
                      {loss.note && (
                        <p className="text-muted-foreground text-sm mt-1 line-clamp-1">
                          {loss.note}
                        </p>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap flex-shrink-0">
                      {formatDate(loss.createdAt)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <BottomNav />
    </div>
  );
};

export default LossList;
