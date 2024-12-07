import { create } from 'zustand/react';
import { DEFAULT_ERROR_MESSAGE, storeApi, StoreResponseCodes } from '../api/API';
import axios from 'axios';
import { produce } from 'immer';

interface StoreCreationStorage {
	creationStoreId: string | null;
	logo: File | null;
	setLogo: (logo: File) => Promise<unknown>;
	createStore: (
		title: string,
		description: string,
	) => Promise<{ creationStoreId: string | null; error: string | null }>;
}

export const useStoreCreationStorage = create<StoreCreationStorage>()((set, get) => ({
	creationStoreId: null,
	logo: null,
	setLogo: async (logo: File) => {
		set((state) => ({
			...state,
			logo: logo,
		}));
	},
	createStore: async (title: string, description: string) => {
		try {
			const response = await storeApi.stores.createStore({
				title: title,
				description: description,
			});
			set(
				produce((state) => {
					state.creationStoreId = response.data.storeId;
				}),
			);
		} catch (e) {
			if (axios.isAxiosError(e)) {
				if (e.status === StoreResponseCodes.STORE_TITLE_BUSY) {
					return { creationStoreId: null, error: 'Название магазина занято' };
				}
			}
			return { creationStoreId: null, error: DEFAULT_ERROR_MESSAGE };
		}
		const logo = get().logo;
		const creationStoreId = get().creationStoreId;
		if (logo && creationStoreId) {
			try {
				await storeApi.stores.updateStoreLogo(creationStoreId, { logo });
			} catch (e) {
				if (axios.isAxiosError(e)) {
					if (e.status === StoreResponseCodes.STORE_NOT_FOUND) {
						return { creationStoreId: null, error: 'Магазин не создался' };
					} else if (e.status === StoreResponseCodes.NOT_OWNER) {
						return { creationStoreId: null, error: 'Вы не владелец магазина' };
					}
				} else {
					return { creationStoreId: null, error: DEFAULT_ERROR_MESSAGE };
				}
			}
		}
		return { creationStoreId, error: null };
	},
}));
