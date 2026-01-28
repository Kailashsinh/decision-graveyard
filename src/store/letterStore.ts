import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UnsentLetter {
  id: string;
  to?: string;
  content: string;
  createdAt: number;
}

interface LetterStore {
  letters: UnsentLetter[];
  addLetter: (letter: Omit<UnsentLetter, 'id' | 'createdAt'>) => void;
  getLetter: (id: string) => UnsentLetter | undefined;
}

export const useLetterStore = create<LetterStore>()(
  persist(
    (set, get) => ({
      letters: [],
      
      addLetter: (letter) => {
        const newLetter: UnsentLetter = {
          ...letter,
          id: crypto.randomUUID(),
          createdAt: Date.now(),
        };
        set((state) => ({
          letters: [newLetter, ...state.letters],
        }));
      },
      
      getLetter: (id) => {
        return get().letters.find((l) => l.id === id);
      },
    }),
    {
      name: 'unsentLetters',
    }
  )
);
