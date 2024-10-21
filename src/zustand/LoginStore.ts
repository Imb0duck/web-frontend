import { create } from 'zustand/react';
import { authApi } from '../api/API';
import { AxiosResponse } from 'axios';

interface LoginStore {
	isAuthError: boolean;
	isFetching: boolean;
	errorMsg: string | null;
	login: (login: string, password: string) => Promise<void>;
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
		const response = await authApi.auth.postLogin({ email: login, password });

		if (response.data.access_token !== null) {
			set((state) => ({ ...state, isAuthError: false, errorMsg: null }));
			return;
		}
		throw new Error('401');
	},

	setIsFetching: (isFetching: boolean) => {
		set((state) => ({ ...state, isFetching }));
	},
}));
