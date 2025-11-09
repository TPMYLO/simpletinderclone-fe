import { atom } from 'recoil';
import type { Person } from '../types';

// Current card index in the swiper
export const currentCardIndexState = atom<number>({
  key: 'currentCardIndex',
  default: 0,
});

// Match modal state
export const matchModalState = atom<{
  visible: boolean;
  matchedPerson: Person | null;
}>({
  key: 'matchModal',
  default: {
    visible: false,
    matchedPerson: null,
  },
});

// Loading state for splash screen
export const isLoadingState = atom<boolean>({
  key: 'isLoading',
  default: true,
});
