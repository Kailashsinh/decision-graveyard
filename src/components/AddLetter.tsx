import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLetterStore } from '../store/letterStore';

const AddLetter = () => {
  const navigate = useNavigate();
  const { addLetter } = useLetterStore();
  
  const [to, setTo] = useState('');
  const [content, setContent] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    addLetter({
      to: to.trim() || undefined,
      content: content.trim(),
    });

    setSaved(true);
  };

  if (saved) {
    return (
      <div className="min-h-screen bg-background">
        <div className="grain-overlay" />
        
        <div className="max-w-xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="text-center py-16 sm:py-20 animate-fade-in">
            <p className="text-foreground text-base sm:text-lg mb-8">
              This has been recorded.
            </p>
            <p className="text-muted-foreground text-sm mb-12">
              You don't need to carry it alone.
            </p>
            <button
              onClick={() => navigate('/letters')}
              className="text-secondary-foreground hover:text-foreground transition-colors text-sm"
            >
              Return to Letters →
            </button>
          </div>
        </div>
      </div>
    );
  }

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

        <h1 className="text-xl sm:text-2xl font-medium text-foreground tracking-wide mb-2">
          Write What Was Never Said
        </h1>
        <p className="text-muted-foreground text-sm mb-8 sm:mb-12">
          Some words never find their way out. Leave them here.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          {/* To */}
          <div>
            <label className="block text-sm text-secondary-foreground mb-3">
              Who is this for?
            </label>
            <input
              type="text"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="graveyard-input"
              placeholder="Optional"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm text-secondary-foreground mb-3">
              Your words
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="graveyard-input min-h-[200px] sm:min-h-[280px] resize-none"
              placeholder="Write what you never got to say."
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!content.trim()}
            className="btn-bury w-full text-center tracking-widest uppercase disabled:opacity-50 disabled:cursor-not-allowed py-4"
          >
            Leave this here
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddLetter;
