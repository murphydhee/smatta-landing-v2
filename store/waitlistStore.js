import { create } from 'zustand';

export const useWaitlistStore = create((set) => ({
  showJoinWaitlistSuccessful: false,
  setShowJoinWaitlistSuccessful: (showJoinWaitlistSuccessful) =>
    set({ showJoinWaitlistSuccessful }),
}));
