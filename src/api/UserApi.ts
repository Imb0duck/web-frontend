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

/** HTTPValidationError */
export interface HTTPValidationError {
	/** Detail */
	detail?: ValidationError[];
}

/** NewPasswordRequestModel */
export interface NewPasswordRequestModel {
	/**
	 * New Password
	 * @minLength 8
	 * @maxLength 64
	 */
	new_password: string;
}

/** ReturnExceptionModel */
export interface ReturnExceptionModel {
	/** Detail */
	detail: string;
}

/** ReturnFoundUserModel */
export interface ReturnFoundUserModel {
	/** Detail */
	detail: string;
	/** User Id */
	user_id: string;
}

/** ReturnMessageModel */
export interface ReturnMessageModel {
	/** Detail */
	detail: string;
}

/** UserCreationModel */
export interface UserCreationModel {
	/**
	 * Birthdate
	 * @format date
	 */
	birthdate: string;
	/**
	 * Email
	 * @format email
	 * @minLength 1
	 * @maxLength 128
	 */
	email: string;
	/**
	 * First Name
	 * @minLength 2
	 * @maxLength 30
	 */
	first_name: string;
	/**
	 * Last Name
	 * @minLength 2
	 * @maxLength 30
	 */
	last_name: string;
	/**
	 * Password
	 * @minLength 8
	 * @maxLength 64
	 */
	password: string;
}

/** UserInfoModel */
export interface UserInfoModel {
	/**
	 * Birthdate
	 * @format date
	 */
	birthdate: string;
	/**
	 * Email
	 * @format email
	 * @minLength 1
	 * @maxLength 128
	 */
	email: string;
	/**
	 * First Name
	 * @minLength 2
	 * @maxLength 30
	 */
	first_name: string;
	/**
	 * Last Name
	 * @minLength 2
	 * @maxLength 30
	 */
	last_name: string;
}

/** UserInfoResponseModel */
export interface UserInfoResponseModel {
	/** Message */
	message: string;
	user: UserInfoModel;
}

/** ValidationError */
export interface ValidationError {
	/** Location */
	loc: (string | number)[];
	/** Message */
	msg: string;
	/** Error Type */
	type: string;
}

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
 * @title FastAPI
 * @version 0.1.0
 */
export class UserApi<SecurityDataType extends unknown> {
	http: HttpClient<SecurityDataType>;

	constructor(http: HttpClient<SecurityDataType>) {
		this.http = http;
	}

	users = {
		/**
		 * @description Регистрирует нового пользователя с указанной информацией и в случае успеха отправляет письмо для подтверждения аккаунта
		 *
		 * @name PostCreateUser
		 * @summary Создание нового пользователя
		 * @request POST:/users
		 */
		postCreateUser: (data: UserCreationModel, params: RequestParams = {}) =>
			this.http.request<ReturnMessageModel, HTTPValidationError>({
				path: `/users`,
				method: 'POST',
				body: data,
				type: ContentType.Json,
				format: 'json',
				...params,
			}),

		/**
		 * @description Ищет зарегистрированного пользователя с подтверждённым аккаунтом по emailи пароль. Это внутренний эндпоинт, который не должен быть доступен через API Gateway (нужен для сервиса аутентификации)
		 *
		 * @name GetFindVerifiedUser
		 * @summary Поиск пользователя по email и пароль
		 * @request GET:/users/find
		 */
		getFindVerifiedUser: (
			query: {
				/** Email */
				email: string;
				/** Password */
				password: string;
			},
			params: RequestParams = {},
		) =>
			this.http.request<ReturnFoundUserModel, ReturnExceptionModel | HTTPValidationError>({
				path: `/users/find`,
				method: 'GET',
				query: query,
				format: 'json',
				...params,
			}),

		/**
		 * @description Извлекает из токена доступа способ идентификации текущего пользователя и возвращает сведения о текущем пользователе
		 *
		 * @name GetMeInfo
		 * @summary Получение сведений текущего пользователя
		 * @request GET:/users/me
		 * @secure
		 */
		getMeInfo: (params: RequestParams = {}) =>
			this.http.request<UserInfoResponseModel, ReturnExceptionModel>({
				path: `/users/me`,
				method: 'GET',
				secure: true,
				format: 'json',
				...params,
			}),

		/**
		 * @description Отправляет электронное письмо на email текущего пользователя. Информация о текущем пользователе берётся из access_token, передающегося в запросе
		 *
		 * @name PostSendResetPasswordEmailWithCode
		 * @summary Начало восстановление пароля
		 * @request POST:/users/reset-password
		 * @secure
		 */
		postSendResetPasswordEmailWithCode: (params: RequestParams = {}) =>
			this.http.request<ReturnMessageModel, any>({
				path: `/users/reset-password`,
				method: 'POST',
				secure: true,
				format: 'json',
				...params,
			}),

		/**
		 * No description
		 *
		 * @name PostResetPasswordCompletionWithCode
		 * @summary Завершение восстановления пароля
		 * @request POST:/users/reset-password/{code}
		 * @secure
		 */
		postResetPasswordCompletionWithCode: (
			code: string,
			data: NewPasswordRequestModel,
			params: RequestParams = {},
		) =>
			this.http.request<ReturnMessageModel, HTTPValidationError>({
				path: `/users/reset-password/${code}`,
				method: 'POST',
				body: data,
				secure: true,
				type: ContentType.Json,
				format: 'json',
				...params,
			}),

		/**
		 * @description Завершает регистрация аккаунта
		 *
		 * @name PostVerifyEmailWithCode
		 * @summary Подтверждение аккаунта (т.е. электронной почты).
		 * @request POST:/users/verify-email/{code}
		 */
		postVerifyEmailWithCode: (code: string, params: RequestParams = {}) =>
			this.http.request<ReturnMessageModel, HTTPValidationError>({
				path: `/users/verify-email/${code}`,
				method: 'POST',
				format: 'json',
				...params,
			}),
	};
}
