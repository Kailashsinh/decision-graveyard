import { useNavigate } from 'react-router-dom';
import { useLetterStore } from '../store/letterStore';
import BottomNav from './BottomNav';

const LetterList = () => {
  const navigate = useNavigate();
  const { letters } = useLetterStore();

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
              Unsent Letters
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              {letters.length} letter{letters.length !== 1 ? 's' : ''} left here
            </p>
          </div>
          
          <button
            onClick={() => navigate('/letters/add')}
            className="btn-bury text-sm w-full sm:w-auto"
          >
            + Write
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
            className="text-foreground text-sm border-b border-foreground pb-1 whitespace-nowrap"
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

        {/* Letter List */}
        {letters.length === 0 ? (
          <div className="text-center py-16 sm:py-20">
            <p className="text-muted-foreground mb-6">
              No letters yet.
            </p>
            <button
              onClick={() => navigate('/letters/add')}
              className="text-secondary-foreground hover:text-foreground transition-colors"
            >
              Write your first letter →
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {letters.map((letter, index) => (
              <div
                key={letter.id}
                onClick={() => navigate(`/letter/${letter.id}`)}
                className="opacity-0 animate-fade-in cursor-pointer"
                style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
              >
                <div className="tombstone-card p-4 sm:p-5">
                  <div className="flex justify-between items-start gap-4">
                    <div className="min-w-0 flex-1">
                      {letter.to && (
                        <p className="text-sm text-secondary-foreground mb-1 truncate">
                          To: {letter.to}
                        </p>
                      )}
                      <p className="text-foreground line-clamp-2 text-sm sm:text-base">
                        {letter.content}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap flex-shrink-0">
                      {formatDate(letter.createdAt)}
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

export default LetterList;
