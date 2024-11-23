import { create } from 'zustand/react';
import {
	ACCESS_TOKEN,
	authApi,
	AuthResponseCodes,
	DEFAULT_ERROR_MESSAGE,
	REFRESH_TOKEN,
} from '../api/API';
import axios from 'axios';

interface LoginStore {
	login: (login: string, password: string) => Promise<void>;
}

export const useLoginStore = create<LoginStore>()(() => ({
	login: async (login: string, password: string) => {
		try {
			const response = await authApi.auth.postLogin({ email: login, password });
			localStorage.setItem(ACCESS_TOKEN, response.data.accessToken);
			localStorage.setItem(REFRESH_TOKEN, response.data.refreshToken);
			return;
		} catch (e) {
			if (axios.isAxiosError(e)) {
				if (e.status === AuthResponseCodes.WRONG_EMAIL_OR_PASSWORD) {
					throw new Error('Неправильный логин или пароль');
				}
			}
			throw new Error(DEFAULT_ERROR_MESSAGE);
		}
	},
}));
