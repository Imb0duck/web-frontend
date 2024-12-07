import { create } from 'zustand/react';
import { storeApi } from '../api/API';
import type { StoreType } from '../components/home/store/Store';

interface HomeStorage {
	stores: StoreType[];
	isLoading: boolean;
	error: string | null;
	fetchStores: () => Promise<void>;
}

export const useHomeStorage = create<HomeStorage>((set) => ({
	stores: [],
	isLoading: false,
	error: null,
	fetchStores: async () => {
		set({ isLoading: true, error: null });
		try {
			const response = await storeApi.stores.getStoreList();
			const stores = response.data.map((store) => ({
				id: store.storeId,
				name: store.title,
				logoUrl: store.logoUrl,
			}));

			set({ stores, isLoading: false });
		} catch (error) {
			set({ error: 'Unable to load stores', isLoading: false });
		}
	},
}));
