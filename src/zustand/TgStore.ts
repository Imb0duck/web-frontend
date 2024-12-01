import { create } from 'zustand/react';
import { z } from 'zod';
import { tgSchema } from '../components/formvalidation/StoreCreationFormSchema';
import { DEFAULT_ERROR_MESSAGE, NetworksResponseCodes, tgApi } from '../api/API';
import axios from 'axios';

interface TgStoreType {
	createTgChannelActivity: (
		storeId: string,
		data: z.infer<typeof tgSchema>,
	) => Promise<string | null>;
}

export const useTgStore = create<TgStoreType>(() => ({
	createTgChannelActivity: async (storeId: string, data: z.infer<typeof tgSchema>) => {
		try {
			await tgApi.activity.createTgChannelActivity({ storeId, ...data });
		} catch (e) {
			if (axios.isAxiosError(e)) {
				if (e.status === NetworksResponseCodes.NOT_STORE_OWNER) {
					return 'Вы не владелец магазина';
				}
				if (e.status === NetworksResponseCodes.NETWORK_BUSY) {
					// считаем что нет ошибки, если соцсеть уже имеется,
					// чтобы дальше мог продолжаться процесс регистрации магазина.
					return null;
				}
			}
			return DEFAULT_ERROR_MESSAGE;
		}
		return null;
	},
}));
