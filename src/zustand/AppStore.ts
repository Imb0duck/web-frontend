import { create } from 'zustand/react';

interface AppStore {
	isInitialized: boolean;
	setIsInitialized: (isInitialized: boolean) => void;
}

export const useAppStore = create<AppStore>()((set) => ({
	isInitialized: false,
	setIsInitialized: (isInitialized: boolean) => {
		set((state) => ({ ...state, isInitialized }));
	},
}));
