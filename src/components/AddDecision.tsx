import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDecisionStore, Outcome } from '../store/decisionStore';
import SignalWarning from './SignalWarning';

const SUGGESTED_SIGNALS = [
  'Gut feeling',
  'Time pressure',
  'No clarity',
  'External influence',
  'Fear',
  'Overconfidence',
  'Exhaustion',
  'Peer pressure',
];

const AddDecision = () => {
  const navigate = useNavigate();
  const { addDecision, getWarningSignals } = useDecisionStore();
  
  const [title, setTitle] = useState('');
  const [context, setContext] = useState('');
  const [outcome, setOutcome] = useState<Outcome>('regret');
  const [selectedSignals, setSelectedSignals] = useState<string[]>([]);
  const [customSignal, setCustomSignal] = useState('');

  const warningSignals = useMemo(() => {
    return getWarningSignals(selectedSignals);
  }, [selectedSignals, getWarningSignals]);

  const toggleSignal = (signal: string) => {
    setSelectedSignals((prev) =>
      prev.includes(signal)
        ? prev.filter((s) => s !== signal)
        : [...prev, signal]
    );
  };

  const addCustomSignal = () => {
    const trimmed = customSignal.trim();
    if (trimmed && !selectedSignals.includes(trimmed)) {
      setSelectedSignals((prev) => [...prev, trimmed]);
      setCustomSignal('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addDecision({
      title: title.trim(),
      context: context.trim() || undefined,
      outcome,
      ignoredSignals: selectedSignals,
    });

    navigate('/graveyard');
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

        <h1 className="text-2xl font-medium text-foreground tracking-wide mb-2">
          Record a Decision
        </h1>
        <p className="text-muted-foreground text-sm mb-12">
          This is a ritual, not a form.
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Title */}
          <div>
            <label className="block text-sm text-secondary-foreground mb-3">
              Decision Title <span className="text-regret">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="graveyard-input"
              placeholder="What decision did you make?"
              required
            />
          </div>

          {/* Context */}
          <div>
            <label className="block text-sm text-secondary-foreground mb-3">
              Context
            </label>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              className="graveyard-input min-h-[120px] resize-none"
              placeholder="What led to this decision? (optional)"
            />
          </div>

          {/* Outcome */}
          <div>
            <label className="block text-sm text-secondary-foreground mb-3">
              Outcome
            </label>
            <div className="flex gap-3">
              {(['success', 'neutral', 'regret'] as Outcome[]).map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => setOutcome(o)}
                  className={`flex-1 py-3 px-4 border rounded-sm text-sm capitalize transition-all ${
                    outcome === o
                      ? o === 'regret'
                        ? 'border-regret text-foreground bg-card'
                        : 'border-muted-foreground text-foreground bg-card'
                      : 'border-border text-muted-foreground hover:border-muted-foreground'
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>

          {/* Signals Ignored */}
          <div>
            <label className="block text-sm text-secondary-foreground mb-3">
              Signals Ignored
            </label>
            <div className="flex flex-wrap gap-2 mb-4">
              {SUGGESTED_SIGNALS.map((signal) => (
                <button
                  key={signal}
                  type="button"
                  onClick={() => toggleSignal(signal)}
                  className={`signal-chip ${
                    selectedSignals.includes(signal) ? 'selected' : ''
                  }`}
                >
                  {signal}
                </button>
              ))}
            </div>
            
            {/* Custom signals */}
            {selectedSignals
              .filter((s) => !SUGGESTED_SIGNALS.includes(s))
              .map((signal) => (
                <span
                  key={signal}
                  className="signal-chip selected mr-2 mb-2"
                  onClick={() => toggleSignal(signal)}
                >
                  {signal} ×
                </span>
              ))}

            <div className="flex gap-2 mt-3">
              <input
                type="text"
                value={customSignal}
                onChange={(e) => setCustomSignal(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomSignal())}
                className="graveyard-input flex-1"
                placeholder="Add custom signal..."
              />
              <button
                type="button"
                onClick={addCustomSignal}
                className="px-4 py-2 border border-border text-muted-foreground hover:text-foreground hover:border-muted-foreground transition-colors rounded-sm"
              >
                Add
              </button>
            </div>
          </div>

          {/* Warning */}
          {warningSignals.length > 0 && (
            <SignalWarning matchingSignals={warningSignals} />
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={!title.trim()}
            className="btn-bury w-full text-center tracking-widest uppercase disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Bury this decision
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddDecision;
