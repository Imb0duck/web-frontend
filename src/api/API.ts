import { AuthApi, HttpClient } from './AuthAPI';
import { AxiosRequestConfig } from 'axios';

const securityWorker = (): AxiosRequestConfig => {
	const result: AxiosRequestConfig = {};
	const token = 'token';
	// eslint-disable-next-line @typescript-eslint/naming-convention
	result.headers = { Authorization: `Bearer ${token}` };
	return result;
};

const httpClient = new HttpClient({
	baseURL:
		import.meta.env.VITE_NODE_ENV === 'production'
			? import.meta.env.VITE_API_URL
			: import.meta.env.VITE_LOCAL_API_URL,
	securityWorker: securityWorker,
});

export const authApi = new AuthApi(httpClient);
