import { sleep } from './API';

type ResponseType<D = NonNullable<unknown>> = {
	resultCode: number;
	messages: Array<string>;
	data: D;
}; // experimental

type UserType = {
	login: string;
}; // experimental

export type LoginResponseType = {
	message: string | null;
	access_token: string | null;
	refresh_token: string | null;
};

const authMethod = (login: string, password: string): LoginResponseType => {
	if (login === 'admin@admin.ru' && password === 'Admin1234') {
		return {
			message: null,
			access_token: 'aAf3f6o6dvssdG3G55AD3tD',
			refresh_token: 'aAf3fAF4fssdG2d5FdD3tD',
		};
	} else {
		return {
			message: 'Wrong E-mail or password',
			access_token: null,
			refresh_token: null,
		};
	}
}; // experimental

export const AuthAPI = {
	authUser: async (login: string, password: string): Promise<LoginResponseType> => {
		await sleep(1000);
		return authMethod(login, password);
	},
	me: async (): Promise<ResponseType<UserType>> => {
		await sleep(100);

		return {
			resultCode: 0,
			messages: [],
			data: {
				login: 'admin',
			},
		};
	},
};
