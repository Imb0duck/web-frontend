import { create } from 'zustand/react';
import { UserInfoModel } from '../api/UserApi';

export type UserType = {
	email: string | null;
	birthdate: string | null;
	first_name: string | null;
	last_name: string | null;
};

interface UserStore {
	userData: UserType;
	setUserData: (data: UserInfoModel) => void;
}

export const useUserStore = create<UserStore>()((set) => ({
	userData: { email: null, first_name: null, birthdate: null, last_name: null },
	setUserData: (data: UserType) => {
		set((state) => ({ ...state, userData: { ...data } }));
	},
}));
