import { create } from 'zustand/react';
import { storeApi, orderApi, userApi } from '../api/API';
import { OrderInfoModel } from '../api/OrderApi';

interface OrderState {
	order: OrderInfoModel | null;
	fetchOrder: () => Promise<void>;
	cancelOrder: () => void;
	proceedOrder: () => void;
}

export const useOrderStore = create<OrderState>((set) => ({
	order: null,
	fetchOrder: async () => {
		set({});
	},
	cancelOrder: async () => {
		console.log('Заказ отменён');
	},
	proceedOrder: async () => {
		console.log('Статус заказа изменён');
	},
}));
