import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Outcome = 'success' | 'neutral' | 'regret';

export interface Decision {
  id: string;
  title: string;
  context?: string;
  outcome: Outcome;
  ignoredSignals: string[];
  createdAt: number;
}

interface DecisionStore {
  decisions: Decision[];
  addDecision: (decision: Omit<Decision, 'id' | 'createdAt'>) => void;
  getDecision: (id: string) => Decision | undefined;
  getPatterns: () => { signal: string; count: number }[];
  getWarningSignals: (signals: string[]) => string[];
}

export const useDecisionStore = create<DecisionStore>()(
  persist(
    (set, get) => ({
      decisions: [],
      
      addDecision: (decision) => {
        const newDecision: Decision = {
          ...decision,
          id: crypto.randomUUID(),
          createdAt: Date.now(),
        };
        set((state) => ({
          decisions: [newDecision, ...state.decisions],
        }));
      },
      
      getDecision: (id) => {
        return get().decisions.find((d) => d.id === id);
      },
      
      getPatterns: () => {
        const regretDecisions = get().decisions.filter((d) => d.outcome === 'regret');
        const signalCounts: Record<string, number> = {};
        
        regretDecisions.forEach((decision) => {
          decision.ignoredSignals.forEach((signal) => {
            const normalized = signal.toLowerCase().trim();
            signalCounts[normalized] = (signalCounts[normalized] || 0) + 1;
          });
        });
        
        return Object.entries(signalCounts)
          .map(([signal, count]) => ({ signal, count }))
          .filter((p) => p.count >= 2)
          .sort((a, b) => b.count - a.count);
      },
      
      getWarningSignals: (signals) => {
        const patterns = get().getPatterns();
        const patternSignals = new Set(patterns.map((p) => p.signal.toLowerCase()));
        return signals.filter((s) => patternSignals.has(s.toLowerCase().trim()));
      },
    }),
    {
      name: 'decisionGraveyard',
    }
  )
);
