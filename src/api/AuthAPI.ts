/* eslint-disable */
/* tslint:disable */
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

import type {
	AxiosInstance,
	AxiosRequestConfig,
	AxiosResponse,
	HeadersDefaults,
	ResponseType,
} from 'axios';
import axios from 'axios';

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
	extends Omit<AxiosRequestConfig, 'data' | 'params' | 'url' | 'responseType'> {
	/** set parameter to `true` for call `securityWorker` for this request */
	secure?: boolean;
	/** request path */
	path: string;
	/** content type of request body */
	type?: ContentType;
	/** query params */
	query?: QueryParamsType;
	/** format of response (i.e. response.json() -> format: "json") */
	format?: ResponseType;
	/** request body */
	body?: unknown;
}

export type RequestParams = Omit<FullRequestParams, 'body' | 'method' | 'query' | 'path'>;

export interface ApiConfig<SecurityDataType = unknown>
	extends Omit<AxiosRequestConfig, 'data' | 'cancelToken'> {
	securityWorker?: (
		securityData: SecurityDataType | null,
	) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
	secure?: boolean;
	format?: ResponseType;
}

export enum ContentType {
	Json = 'application/json',
	FormData = 'multipart/form-data',
	UrlEncoded = 'application/x-www-form-urlencoded',
	Text = 'text/plain',
}

export class HttpClient<SecurityDataType = unknown> {
	public instance: AxiosInstance;
	private securityData: SecurityDataType | null = null;
	private securityWorker?: ApiConfig<SecurityDataType>['securityWorker'];
	private secure?: boolean;
	private format?: ResponseType;

	constructor({
		securityWorker,
		secure,
		format,
		...axiosConfig
	}: ApiConfig<SecurityDataType> = {}) {
		this.instance = axios.create({ ...axiosConfig, baseURL: axiosConfig.baseURL || '' });
		this.secure = secure;
		this.format = format;
		this.securityWorker = securityWorker;
	}

	public setSecurityData = (data: SecurityDataType | null) => {
		this.securityData = data;
	};

	protected mergeRequestParams(
		params1: AxiosRequestConfig,
		params2?: AxiosRequestConfig,
	): AxiosRequestConfig {
		const method = params1.method || (params2 && params2.method);

		return {
			...this.instance.defaults,
			...params1,
			...(params2 || {}),
			headers: {
				...((method &&
					this.instance.defaults.headers[
						method.toLowerCase() as keyof HeadersDefaults
					]) ||
					{}),
				...(params1.headers || {}),
				...((params2 && params2.headers) || {}),
			},
		};
	}

	protected stringifyFormItem(formItem: unknown) {
		if (typeof formItem === 'object' && formItem !== null) {
			return JSON.stringify(formItem);
		} else {
			return `${formItem}`;
		}
	}

	protected createFormData(input: Record<string, unknown>): FormData {
		if (input instanceof FormData) {
			return input;
		}
		return Object.keys(input || {}).reduce((formData, key) => {
			const property = input[key];
			const propertyContent: any[] = property instanceof Array ? property : [property];

			for (const formItem of propertyContent) {
				const isFileType = formItem instanceof Blob || formItem instanceof File;
				formData.append(key, isFileType ? formItem : this.stringifyFormItem(formItem));
			}

			return formData;
		}, new FormData());
	}

	public request = async <T = any, _E = any>({
		secure,
		path,
		type,
		query,
		format,
		body,
		...params
	}: FullRequestParams): Promise<AxiosResponse<T>> => {
		const secureParams =
			((typeof secure === 'boolean' ? secure : this.secure) &&
				this.securityWorker &&
				(await this.securityWorker(this.securityData))) ||
			{};
		const requestParams = this.mergeRequestParams(params, secureParams);
		const responseFormat = format || this.format || undefined;

		if (type === ContentType.FormData && body && body !== null && typeof body === 'object') {
			body = this.createFormData(body as Record<string, unknown>);
		}

		if (type === ContentType.Text && body && body !== null && typeof body !== 'string') {
			body = JSON.stringify(body);
		}

		return this.instance.request({
			...requestParams,
			headers: {
				...(requestParams.headers || {}),
				...(type ? { 'Content-Type': type } : {}),
			},
			params: query,
			responseType: responseFormat,
			data: body,
			url: path,
		});
	};
}

/**
 * @title Auth Service API
 * @version 1.0.0
 *
 * API для управления сессиями пользователей
 */
export class AuthApi<SecurityDataType extends unknown> {
	http: HttpClient<SecurityDataType>;

	constructor(http: HttpClient<SecurityDataType>) {
		this.http = http;
	}

	auth = {
		/**
		 * @description Принимает email и пароль, в случае успеха возвращает access_token и refresh_token
		 *
		 * @name LoginCreate
		 * @summary Аутентификация пользователя
		 * @request POST:/auth/login
		 */
		loginCreate: (
			data: {
				/**
				 * Email пользователя
				 * @minLength 1
				 * @maxLength 128
				 * @example "user@example.com"
				 */
				email?: string;
				/**
				 * Пароль пользователя
				 * @minLength 8
				 * @maxLength 64
				 * @example "password123"
				 */
				password?: string;
			},
			params: RequestParams = {},
		) =>
			this.http.request<
				{
					/** Токен доступа */
					access_token?: string;
					/** Токен обновления */
					refresh_token?: string;
					/** Сообщение */
					message?: string;
				},
				{
					/** Сообщение */
					message?: string;
					/**
					 * Токен доступа
					 * @example null
					 */
					access_token?: string;
					/**
					 * Токен обновления
					 * @example null
					 */
					refresh_token?: string;
				}
			>({
				path: `/auth/login`,
				method: 'POST',
				body: data,
				type: ContentType.Json,
				format: 'json',
				...params,
			}),

		/**
		 * @description Проверяет токен доступа, содержащийся в заголовках запроса и в случае успеха возвращает идентификатор текущего пользователя
		 *
		 * @name ValidateCreate
		 * @summary Валидация токена доступа
		 * @request POST:/auth/validate
		 * @secure
		 */
		validateCreate: (params: RequestParams = {}) =>
			this.http.request<
				{
					/**
					 * Сообщение
					 * @example "success"
					 */
					message?: string;
					/** Идентификатор пользователя, который владеет access_token */
					user_id?: string;
				},
				{
					/**
					 * Сообщение
					 * @example "invalid access_token"
					 */
					message?: string;
					/**
					 * Идентификатор пользователя, который владеет access_token
					 * @example null
					 */
					user_id?: string;
				}
			>({
				path: `/auth/validate`,
				method: 'POST',
				secure: true,
				format: 'json',
				...params,
			}),

		/**
		 * @description Помещает access_token и refresh_token в чёрный список на бэкенде
		 *
		 * @name LogoutCreate
		 * @summary Завершение сеанса пользователя
		 * @request POST:/auth/logout
		 * @secure
		 */
		logoutCreate: (params: RequestParams = {}) =>
			this.http.request<
				{
					/** Сообщение */
					message?: string;
				},
				{
					/** Сообщение */
					message?: string;
				}
			>({
				path: `/auth/logout`,
				method: 'POST',
				secure: true,
				format: 'json',
				...params,
			}),

		/**
		 * @description Обновляет access_token и refresh_token в куках с использованием предоставленного refresh_token
		 *
		 * @name RefreshCreate
		 * @summary Обновление токенов
		 * @request POST:/auth/refresh
		 */
		refreshCreate: (
			data: {
				/**
				 * Токен доступа
				 * @format string
				 */
				refresh_token?: string;
			},
			params: RequestParams = {},
		) =>
			this.http.request<
				{
					/** Токен доступа */
					access_token?: string;
					/** Токен доступа */
					refresh_token?: string;
					/** Сообщение */
					message?: string;
				},
				{
					/**
					 * Токен доступа
					 * @example null
					 */
					access_token?: string;
					/**
					 * Токен доступа
					 * @example null
					 */
					refresh_token?: string;
					/** Сообщение */
					message?: string;
				}
			>({
				path: `/auth/refresh`,
				method: 'POST',
				body: data,
				type: ContentType.Json,
				format: 'json',
				...params,
			}),
	};
}
