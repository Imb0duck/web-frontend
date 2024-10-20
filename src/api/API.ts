import { AuthApi, HttpClient } from './AuthAPI';

const httpClient = new HttpClient({
	withCredentials: true,
	baseURL: import.meta.env.VITE_API_URL,
});

export const authApi = new AuthApi(httpClient);
