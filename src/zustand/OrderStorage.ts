import { create } from 'zustand/react';
import { DEFAULT_ERROR_MESSAGE, orderApi, OrderResponseCodes } from '../api/API';
import { OrderInfoModel } from '../api/OrderApi';
import axios from 'axios';

interface OrderState {
	order: OrderInfoModel | null;
	fetchOrder: () => Promise<void>;
	loadOrders: () => Promise<{ activeOrders: OrderInfoModel[]; archivedOrders: OrderInfoModel[] }>;
	cancelOrder: () => void;
	proceedOrder: () => void;
}

export const useOrderStorage = create<OrderState>((set) => ({
	order: null,
	fetchOrder: async () => {
		set({});
	},
	loadOrders: async () => {
		try {
			const activeResponse = await orderApi.orders.getActiveOrders({ orderedFrom: true });
			const archivedResponse = await orderApi.orders.getArchiveOrders({ orderedFrom: true });
			return {
				activeOrders: activeResponse.data.orders,
				archivedOrders: archivedResponse.data.orders,
			};
		} catch (e) {
			if (axios.isAxiosError(e)) {
				if (e.status === OrderResponseCodes.NOT_SELLER) {
					throw new Error('Вы не продавец');
				}
			}
			throw new Error(DEFAULT_ERROR_MESSAGE);
		}
	},
	cancelOrder: async () => {
		console.log('Заказ отменён');
	},
	proceedOrder: async () => {
		console.log('Статус заказа изменён');
	},
}));
