import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface LossLog {
  id: string;
  loss: string;
  note?: string;
  createdAt: number;
}

interface LossStore {
  losses: LossLog[];
  addLoss: (loss: Omit<LossLog, 'id' | 'createdAt'>) => void;
  getLoss: (id: string) => LossLog | undefined;
}

export const useLossStore = create<LossStore>()(
  persist(
    (set, get) => ({
      losses: [],
      
      addLoss: (loss) => {
        const newLoss: LossLog = {
          ...loss,
          id: crypto.randomUUID(),
          createdAt: Date.now(),
        };
        set((state) => ({
          losses: [newLoss, ...state.losses],
        }));
      },
      
      getLoss: (id) => {
        return get().losses.find((l) => l.id === id);
      },
    }),
    {
      name: 'lossLogs',
    }
  )
);
