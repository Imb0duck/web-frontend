import { create } from 'zustand/react';
import { ACCESS_TOKEN_NAME, authApi, REFRESH_TOKEN_NAME } from '../api/API';
import axios from 'axios';

interface LoginStore {
	isAuthError: boolean;
	isFetching: boolean;
	errorMsg: string | null;
	login: (login: string, password: string) => Promise<boolean>;
	setIsFetching: (isFetching: boolean) => void;
	setErrorMsg: (msg: string) => void;
}

export const useLoginStore = create<LoginStore>()((set) => ({
	isAuthError: false,
	errorMsg: null,
	isFetching: false,
	setErrorMsg: (msg: string) => {
		set((state) => ({ ...state, isAuthError: true, errorMsg: msg }));
	},
	login: async (login: string, password: string) => {
		set((state) => ({ ...state, isFetching: true }));
		try {
			const response = await authApi.auth.postLogin({ email: login, password });
			localStorage.setItem(ACCESS_TOKEN_NAME, response.data.access_token);
			localStorage.setItem(REFRESH_TOKEN_NAME, response.data.refresh_token);
			set((state) => ({ ...state, isAuthError: false, errorMsg: null }));
			return true;
		} catch (e) {
			if (axios.isAxiosError(e)) {
				return false;
			} else {
				return false;
			}
		}
	},

	setIsFetching: (isFetching: boolean) => {
		set((state) => ({ ...state, isFetching }));
	},
}));
