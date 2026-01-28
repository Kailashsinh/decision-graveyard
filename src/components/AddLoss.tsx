import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLossStore } from '../store/lossStore';

const AddLoss = () => {
  const navigate = useNavigate();
  const { addLoss } = useLossStore();
  
  const [loss, setLoss] = useState('');
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loss.trim()) return;

    addLoss({
      loss: loss.trim(),
      note: note.trim() || undefined,
    });

    navigate('/losses');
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

        <h1 className="text-xl sm:text-2xl font-medium text-foreground tracking-wide mb-2">
          Record a Loss
        </h1>
        <p className="text-muted-foreground text-sm mb-8 sm:mb-12">
          Some things are lost forever. This is a place to remember.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          {/* Loss */}
          <div>
            <label className="block text-sm text-secondary-foreground mb-3">
              What was lost <span className="text-regret">*</span>
            </label>
            <input
              type="text"
              value={loss}
              onChange={(e) => setLoss(e.target.value)}
              className="graveyard-input"
              placeholder="A person, a moment, an opportunity..."
              required
            />
          </div>

          {/* Note */}
          <div>
            <label className="block text-sm text-secondary-foreground mb-3">
              Note
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="graveyard-input min-h-[120px] sm:min-h-[150px] resize-none"
              placeholder="Optional"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!loss.trim()}
            className="btn-bury w-full text-center tracking-widest uppercase disabled:opacity-50 disabled:cursor-not-allowed py-4"
          >
            Record this loss
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddLoss;
