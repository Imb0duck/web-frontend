import { create } from 'zustand/react';
import { UserInfoModel } from '../api/UserApi';
import camelcaseKeys from 'camelcase-keys';

export type UserType = {
	email: string | null;
	birthdate: string | null;
	firstName: string | null;
	lastName: string | null;
};

interface UserStore {
	userData: UserType;
	setUserData: (data: UserInfoModel) => void;
}

export const useUserStore = create<UserStore>()((set) => ({
	userData: {} as UserType,
	setUserData: (data: UserInfoModel) => {
		set((state) => ({
			...state,
			userData: {
				...camelcaseKeys({ ...data }),
			},
		}));
	},
}));
