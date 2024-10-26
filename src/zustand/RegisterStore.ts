import { create } from 'zustand/react';
import { userApi } from '../api/API';

interface RegisterStore {
	isFetching: boolean;
	setIsFetching: (isFetching: boolean) => void;

	register: (
		firstName: string,
		lastName: string,
		email: string,
		birthdate: string,
		password: string,
	) => Promise<void>;
}

export const useRegisterStore = create<RegisterStore>()((set) => ({
	isFetching: false,

	setIsFetching: (isFetching: boolean) => {
		set((state) => ({ ...state, isFetching }));
	},

	register: async (
		firstName: string,
		lastName: string,
		email: string,
		birthdate: string,
		password: string,
	) => {
		set((state) => ({ ...state, isFetching: true }));
		await userApi.users.postCreateUser({
			first_name: firstName,
			last_name: lastName,
			email: email,
			password: password,
			birthdate: birthdate,
		});
		// error codes: 422. Never achieve
	},
}));
