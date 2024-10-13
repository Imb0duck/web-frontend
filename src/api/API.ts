import axios from 'axios';

export const instance = axios.create({
	withCredentials: true,
	baseURL: import.meta.env.VITE_API_URL,
});

export const sleep = (ms: number): Promise<unknown> => {
	return new Promise((resolve) => setTimeout(resolve, ms));
};
