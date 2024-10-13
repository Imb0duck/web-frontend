import { create } from 'zustand/react';
import { AuthAPI, LoginResponseType } from '../api/AuthAPI';

interface LoginStore {
	isAuthError: boolean;
	isFetching: boolean;
	errorMsg: string | null;
	login: (login: string, password: string) => Promise<LoginResponseType>;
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
		const response = await AuthAPI.authUser(login, password);
		if (response.access_token !== null) {
			set((state) => ({ ...state, isAuthError: false, errorMsg: null }));
			return response;
		}
		throw new Error('401');
	},

	setIsFetching: (isFetching: boolean) => {
		set((state) => ({ ...state, isFetching }));
	},
}));
