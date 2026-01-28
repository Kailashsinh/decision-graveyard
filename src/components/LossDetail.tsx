import { useNavigate, useParams } from 'react-router-dom';
import { useLossStore } from '../store/lossStore';

const LossDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getLoss } = useLossStore();
  
  const loss = id ? getLoss(id) : undefined;

  if (!loss) {
    return (
      <div className="min-h-screen bg-background">
        <div className="grain-overlay" />
        <div className="max-w-xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <p className="text-muted-foreground">Loss not found.</p>
          <button
            onClick={() => navigate('/losses')}
            className="mt-4 text-secondary-foreground hover:text-foreground transition-colors"
          >
            ← Back to Losses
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
          onClick={() => navigate('/losses')}
          className="text-muted-foreground text-sm hover:text-foreground transition-colors mb-8 sm:mb-12"
        >
          ← Back to Losses
        </button>

        <article className="space-y-6 sm:space-y-8">
          {/* Date */}
          <p className="text-sm text-muted-foreground">
            {formatDate(loss.createdAt)}
          </p>

          {/* Loss */}
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">
              What was lost
            </p>
            <h1 className="text-xl sm:text-2xl font-medium text-foreground">
              {loss.loss}
            </h1>
          </div>

          {/* Note */}
          {loss.note && (
            <div className="py-6 sm:py-8 border-t border-b border-border">
              <p className="text-foreground whitespace-pre-wrap leading-relaxed text-sm sm:text-base">
                {loss.note}
              </p>
            </div>
          )}

          {/* Footer */}
          <p className="text-sm text-muted-foreground italic pt-4">
            This loss is recorded. It will not be forgotten.
          </p>
        </article>
      </div>
    </div>
  );
};

export default LossDetail;
