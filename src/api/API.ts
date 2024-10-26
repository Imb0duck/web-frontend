import axios, { AxiosRequestConfig } from 'axios';
import { useAuthStore } from '../zustand/AuthStore';
import { StatusCodes } from 'http-status-codes';
import { AuthApi, HttpClient } from './AuthAPI';
import { UserApi } from './UserApi';
import { useEffect, useState } from 'react';
import { useAppStore } from '../zustand/AppStore';

export const REFRESH_TOKEN_NAME = 'refresh_token';
export const ACCESS_TOKEN_NAME = 'access_token';

export enum AuthResponseCodes {
	WRONG_EMAIL_OR_PASSWORD = StatusCodes.BAD_REQUEST,
}

export enum UserResponseCodes {
	UNAUTHORIZED = StatusCodes.UNAUTHORIZED,
	EMAIL_VERIFY_FAILED = StatusCodes.GONE,
}

const securityWorker = (): AxiosRequestConfig => {
	const result: AxiosRequestConfig = {};
	const token = localStorage.getItem(ACCESS_TOKEN_NAME);
	// eslint-disable-next-line @typescript-eslint/naming-convention
	result.headers = { Authorization: `Bearer ${token}` };
	return result;
};

const httpClient = new HttpClient({
	baseURL:
		import.meta.env.VITE_NODE_ENV === 'production'
			? import.meta.env.VITE_API_URL
			: import.meta.env.VITE_LOCAL_API_URL,
	headers: {
		withCredentials: true,
	},
	securityWorker: securityWorker,
});

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
export const AxiosInstance = ({ children }) => {
	//this flag sets in true when interceptors were added. useEffect is async function, and we must be sure that interceptors have been set!
	const [interceptorInitialized, setInterceptorInitialized] = useState(false);
	const { setIsAuth } = useAuthStore();
	const { isInitialized } = useAppStore();

	useEffect(() => {
		setInterceptorInitialized(true);
		return () => {
			httpClient.instance.interceptors.response.use(
				(response) => {
					return response;
				},
				async (error) => {
					if (error.response?.status === StatusCodes.UNAUTHORIZED) {
						if ('Authorization' in error.config.headers) {
							const token = localStorage.getItem(REFRESH_TOKEN_NAME);
							if (!token) {
								setIsAuth(false);
								if (isInitialized) {
									window.location.href = '/login';
								}
								return Promise.reject(error);
							}

							// here config of original request, response of that was intercepted. It's need for avoid cycles of 401 codes from refresh
							const originalConfig = error.config;
							if (!originalConfig._isRetry) {
								originalConfig._isRetry = true;

								try {
									const response = await authApi.auth.postRefresh({
										refresh_token: token,
									});
									localStorage.setItem(
										ACCESS_TOKEN_NAME,
										response.data.access_token,
									);
									localStorage.setItem(
										REFRESH_TOKEN_NAME,
										response.data.refresh_token,
									);
									originalConfig.headers.Authorization = `Bearer ${response.data.access_token}`;
									return axios(originalConfig);
								} catch (refreshError) {
									setIsAuth(false);
									if (isInitialized) {
										window.location.href = '/login';
									}
									localStorage.removeItem(REFRESH_TOKEN_NAME);
									return Promise.reject(error);
								}
							}
							return Promise.reject(error);
						} else {
							return Promise.reject(error);
						}
					} else {
						return Promise.reject(error);
					}
				},
			);
		};
	}, [isInitialized, interceptorInitialized, setIsAuth]);
	return interceptorInitialized && children;
};

export const authApi = new AuthApi(httpClient);

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
export const userApi = new UserApi(httpClient);
