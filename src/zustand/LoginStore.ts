import { create } from 'zustand/react';
import { authApi } from '../api/API';
import { AxiosResponse } from 'axios';

interface LoginStore {
	isAuthError: boolean;
	isFetching: boolean;
	errorMsg: string | null;
	login: (
		login: string,
		password: string,
	) => Promise<
		AxiosResponse<{ access_token?: string; refresh_token?: string; message?: string }>
	>;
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
		const response = await authApi.auth.loginCreate({ email: login, password });
		if (response.data.access_token !== null) {
			set((state) => ({ ...state, isAuthError: false, errorMsg: null }));
			return response;
		}
		throw new Error('401');
	},

	setIsFetching: (isFetching: boolean) => {
		set((state) => ({ ...state, isFetching }));
	},
}));
