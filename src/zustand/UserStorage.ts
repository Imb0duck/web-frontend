import { create } from 'zustand/react';
import { UserInfoModel } from '../api/UserApi';
import { produce } from 'immer';
import { DEFAULT_ERROR_MESSAGE, userApi, userApiNoRedirect, UserResponseCodes } from '../api/API';
import axios from 'axios';

interface UserStorage {
	requestedSeller: boolean;
	userData: UserInfoModel | null;
	setUserData: (data: UserInfoModel) => void;
	clearUserData: () => void;
	loadUserData: () => Promise<void>;
	loadUserDataNoRedirect: () => Promise<void>;
	telegramLogin: (telegramId: number) => Promise<string | null>;
	vkLogin: (telegramId: number) => Promise<string | null>;
	telegramLogout: () => Promise<void>;
	vkLogout: () => Promise<void>;
	changePassword: (oldPassword: string, newPassword: string) => Promise<string | null>;
	changeUserData: (
		firstName: string,
		lastName: string,
		birthdate: string,
	) => Promise<string | null>;
	requestSellerRights: (text: string) => Promise<void>;
}

export const useUserStorage = create<UserStorage>()((set) => ({
	requestedSeller: false,
	userData: null,

	setUserData: (data: UserInfoModel) => {
		set((state) => ({
			...state,
			userData: data,
		}));
	},

	clearUserData: () => {
		set((state) => ({
			...state,
			userData: null,
		}));
	},

	telegramLogin: async (tgId: number) => {
		try {
			await userApi.users.patchUpdateUserTgId({ tgId });
			set(
				produce((state) => {
					state.userData.tgId = tgId;
				}),
			);
			return null;
		} catch (error) {
			if (axios.isAxiosError(error)) {
				if (error.status === UserResponseCodes.TELEGRAM_ID_IS_USED) {
					return 'Данный ID уже используется';
				}
			}
			return DEFAULT_ERROR_MESSAGE;
		}
	},

	vkLogin: async (vkId: number) => {
		try {
			await userApi.users.patchUpdateUserVkId({ vkId });
			set(
				produce((state) => {
					state.userData.vkId = vkId;
				}),
			);
			return null;
		} catch (error) {
			if (axios.isAxiosError(error)) {
				if (error.status === UserResponseCodes.VK_ID_IS_USED) {
					return 'Данный ID уже используется';
				}
			}
			return DEFAULT_ERROR_MESSAGE;
		}
	},

	telegramLogout: async () => {
		try {
			await userApi.users.deleteUserTgId();
			set(
				produce((state) => {
					state.userData.tgId = null;
				}),
			);
		} catch (ignored) {
			/* empty */
		}
	},

	vkLogout: async () => {
		try {
			await userApi.users.deleteUserVkId();
			set(
				produce((state) => {
					state.userData.vkId = null;
				}),
			);
		} catch (ignored) {
			/* empty */
		}
	},

	changePassword: async (oldPassword: string, newPassword: string) => {
		try {
			await userApi.users.patchEditUserPassword({ oldPassword, newPassword });
			return null;
		} catch (error) {
			if (axios.isAxiosError(error)) {
				if (error.status === UserResponseCodes.WRONG_PASSWORD) {
					return 'Неправильный пароль';
				}
			}
			return DEFAULT_ERROR_MESSAGE;
		}
	},

	changeUserData: async (firstName: string, lastName: string, birthdate: string) => {
		try {
			await userApi.users.patchEditUser({
				firstName,
				lastName,
				birthdate,
			});

			set(
				produce((state) => {
					state.userData = { ...state.userData, firstName, lastName, birthdate };
				}),
			);
			return null;
		} catch (ignored) {
			return DEFAULT_ERROR_MESSAGE;
		}
	},

	requestSellerRights: async (text: string) => {
		// ----- API REQUEST ----- \\
		await new Promise((resolve) => setTimeout(resolve, 1000));
		console.log(text);
		// ----- API REQUEST ----- \\
		set((state) => ({ ...state, requestedSeller: true }));
	},

	loadUserData: async () => {
		try {
			const response = await userApi.users.getMeInfo();
			set((state) => ({ ...state, userData: response.data }));
		} catch (ignored) {
			/* empty */
		}
	},

	loadUserDataNoRedirect: async () => {
		try {
			const response = await userApiNoRedirect.users.getMeInfo();
			set((state) => ({ ...state, userData: response.data }));
		} catch (ignored) {
			/* empty */
		}
	},
}));
