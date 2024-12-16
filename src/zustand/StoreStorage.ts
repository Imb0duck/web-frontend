import { create } from 'zustand/react';
import { DEFAULT_ERROR_MESSAGE, storeApi, StoreResponseCodes } from '../api/API';
import { StoreShortInfo } from '../api/StoreApi';
import axios from 'axios';

const DEFAULT_LOGO =
	'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYVRu9gTD5fVbPwperoGdQj1YB533S5ewlKw&s';

interface StoreStorage {
	logo: string | null;
	loadLogo: (storeId: string) => Promise<void>;
	loadSellerStores: () => Promise<StoreShortInfo[]>;
}

export const useStoreStorage = create<StoreStorage>()((set) => ({
	logo: null,

	loadLogo: async (storeId: string) => {
		try {
			const response = await storeApi.stores.getStoreInfoShort(storeId);
			if (response.data.logoUrl == undefined) {
				set((state) => ({ ...state, logo: DEFAULT_LOGO }));
			} else {
				set((state) => ({ ...state, logo: response.data.logoUrl }));
			}
		} catch (e) {
			throw new Error('Invalid link');
		}
	},

	loadSellerStores: async () => {
		let stores;
		try {
			const response = await storeApi.stores.getMyStores();
			stores = response.data;
		} catch (e) {
			if (axios.isAxiosError(e)) {
				if (e.status === StoreResponseCodes.NOT_SELLER) {
					throw new Error('Вы не продавец');
				}
			}
			throw new Error(DEFAULT_ERROR_MESSAGE);
		}
		if (stores.length === 0) {
			throw new Error('У вас нет магазинов');
		}
		return stores;
	},
}));
