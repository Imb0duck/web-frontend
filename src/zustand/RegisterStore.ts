import { create } from 'zustand/react';

interface RegisterStore {
	isFetching: boolean;
	setIsFetching: (isFetching: boolean) => void;
	register: (
		firstName: string,
		lastName: string,
		login: string,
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
		login: string,
		birthdate: string,
		password: string,
	) => {
		set((state) => ({ ...state, isFetching: true }));
		// TODO replace when api spec will be ready
		// await userApi.registerUser(firstName, lastName, login, birthdate, password);
		await new Promise((resolve) => setTimeout(resolve, 1000));
	},
}));
