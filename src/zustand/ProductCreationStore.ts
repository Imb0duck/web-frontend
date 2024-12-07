import { create } from 'zustand/react';
import { DEFAULT_ERROR_MESSAGE, ProductResponseCodes, storeApi } from '../api/API';
import axios from 'axios';
import { z } from 'zod';
import productCreationSchema from '../components/formvalidation/ProductCreationFormSchema';

interface ProductCreationStore {
	logo: File | null;
	setLogo: (logo: File) => Promise<unknown>;
	createProduct: (
		storeId: string,
		data: z.infer<typeof productCreationSchema>,
	) => Promise<string | null>;
}

export const useProductCreationStore = create<ProductCreationStore>()((set, get) => ({
	creationProductId: null,
	logo: null,
	setLogo: async (logo: File) => {
		set((state) => ({
			...state,
			logo: logo,
		}));
	},
	createProduct: async (storeId: string, data: z.infer<typeof productCreationSchema>) => {
		let response;
		try {
			response = await storeApi.products.createProduct({ storeId }, data);
		} catch (e) {
			if (axios.isAxiosError(e)) {
				if (e.status === ProductResponseCodes.NOT_STORE_OWNER) {
					return 'Вы не можете добавить товар в чужой магазин';
				}
			}
			return DEFAULT_ERROR_MESSAGE;
		}
		const logo = get().logo;
		if (logo) {
			try {
				await storeApi.products.updateProductLogo(response.data.productId, { logo });
			} catch (e) {
				if (axios.isAxiosError(e)) {
					if (e.status === ProductResponseCodes.PRODUCT_NOT_FOUND) {
						return 'Товар не создался';
					} else if (e.status === ProductResponseCodes.NOT_PRODUCT_OWNER) {
						return 'Вы не владелец товара';
					}
				} else {
					return DEFAULT_ERROR_MESSAGE;
				}
			}
		}
		return null;
	},
}));
