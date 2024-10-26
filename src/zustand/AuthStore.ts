import { create } from 'zustand/react';
import { userApi, UserResponseCodes } from '../api/API';
import axios from 'axios';
import { UserInfoModel } from '../api/UserApi';

interface AuthStore {
	isAuth: boolean;
	login: string | null;
	access_token: string | null;
	refresh_token: string | null;
	setIsAuth: (isAuth: boolean) => void;
	getUserData: () => Promise<UserInfoModel | null>;
}

export const useAuthStore = create<AuthStore>()((set) => ({
	isAuth: false,
	login: null,
	access_token: null,
	refresh_token: null,
	getUserData: async () => {
		try {
			const response = await userApi.users.getMeInfo();
			return response.data.user;
		} catch (e) {
			if (axios.isAxiosError(e)) {
				if (e.status === UserResponseCodes.UNAUTHORIZED) {
					return null;
				}
				// no more codes
				console.error(e);
			}
			// never achieve this
		}
		return null;
	},
	setIsAuth: (isAuth: boolean) => {
		set((state) => ({ ...state, isAuth }));
	},
}));
