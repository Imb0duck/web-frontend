import { create } from 'zustand/react';
import { storeApi } from '../api/API';

const DEFAULT_LOGO =
	'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYVRu9gTD5fVbPwperoGdQj1YB533S5ewlKw&s';

interface StoreStore {
	logo: string | null;
	loadLogo: (storeId: string) => Promise<void>;
}

export const useStoreStore = create<StoreStore>()((set, get) => ({
	logo: null,
	loadLogo: async (storeId: string) => {
		try {
			const response = await storeApi.stores.getStoreInfoShort(storeId);
			if (response.data.logoUrl == undefined) {
				set((state) => ({ ...state, logo: DEFAULT_LOGO }));
			}
			set((state) => ({ ...state, logo: response.data.logoUrl }));
		} catch (e) {
			throw new Error('Invalid link');
		}
	},
}));
