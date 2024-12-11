import { create } from 'zustand/react';
import { storeApi } from '../api/API';
import type { ProductType } from '../components/product/Product';

interface ProductState {
	product: ProductType | null;
	isLoading: boolean;
	error: string | null;
	fetchProduct: (productId: string) => Promise<void>;
}

export const useProductStorage = create<ProductState>((set) => ({
	product: null,
	isLoading: false,
	error: null,
	fetchProduct: async (productId: string) => {
		set({ isLoading: true, error: null });
		try {
			const response = await storeApi.products.getProductInfoFull(productId);
			set({ product: response.data, isLoading: false });
		} catch (error) {
			set({ error: 'Не удалось загрузить данные о товаре', isLoading: false });
		}
	},
}));
