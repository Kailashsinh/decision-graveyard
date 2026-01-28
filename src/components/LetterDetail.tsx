import { useNavigate, useParams } from 'react-router-dom';
import { useLetterStore } from '../store/letterStore';

const LetterDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getLetter } = useLetterStore();
  
  const letter = id ? getLetter(id) : undefined;

  if (!letter) {
    return (
      <div className="min-h-screen bg-background">
        <div className="grain-overlay" />
        <div className="max-w-xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <p className="text-muted-foreground">Letter not found.</p>
          <button
            onClick={() => navigate('/letters')}
            className="mt-4 text-secondary-foreground hover:text-foreground transition-colors"
          >
            ← Back to Letters
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="grain-overlay" />
      
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <button
          onClick={() => navigate('/letters')}
          className="text-muted-foreground text-sm hover:text-foreground transition-colors mb-8 sm:mb-12"
        >
          ← Back to Letters
        </button>

        <article className="space-y-6 sm:space-y-8">
          {/* Date */}
          <p className="text-sm text-muted-foreground">
            {formatDate(letter.createdAt)}
          </p>

          {/* To */}
          {letter.to && (
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                Written for
              </p>
              <p className="text-foreground text-lg sm:text-xl">
                {letter.to}
              </p>
            </div>
          )}

          {/* Content */}
          <div className="py-6 sm:py-8 border-t border-b border-border">
            <p className="text-foreground whitespace-pre-wrap leading-relaxed text-sm sm:text-base">
              {letter.content}
            </p>
          </div>

          {/* Footer */}
          <p className="text-sm text-muted-foreground italic pt-4">
            This has been recorded. You don't need to carry it alone.
          </p>
        </article>
      </div>
    </div>
  );
};

export default LetterDetail;
