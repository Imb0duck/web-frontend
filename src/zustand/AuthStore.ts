import { create } from 'zustand/react';

interface AuthStore {
	isAuth: boolean;
	login: string | null;
	access_token: string | null;
	refresh_token: string | null;
	getUserData: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>()((set) => ({
	isAuth: false,
	login: null,
	access_token: null,
	refresh_token: null,
	getUserData: async () => {
		// TODO replace when api spec will be ready
		return;
		// const response = await AuthAPI.me();
		// if (response.resultCode === 0) {
		// 	set((state) => ({ ...state, isAuth: true, login: response.data.login }));
		// }
	},
}));
