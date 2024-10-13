import React from 'react';
import { useLoginStore } from '../../zustand/LoginStore';
import { useAuthStore } from '../../zustand/AuthStore';
import Login from './Login';

const LoginContainer: React.FC = () => {
	const { login, isFetching, isAuthError, errorMsg, setIsFetching, setErrorMsg } =
			useLoginStore(),
		{ getUserData, isAuth } = useAuthStore();

	const loginUser = async (email: string, password: string) => {
		try {
			const isSuccess = await login(email, password);
			if (isSuccess) {
				await getUserData();
			}
		} catch (_e) {
			const e = _e as Error;
			if (e.message === '401') {
				setErrorMsg('Неправильная почта или пароль');
			}
		}
		setIsFetching(false);
	};

	return (
		<Login
			loginUser={loginUser}
			isFetching={isFetching}
			isAuthError={isAuthError}
			errorMsg={errorMsg}
			isAuth={isAuth}
			registerRedirectLink={'/register'}
		/>
	);
};

export default LoginContainer;
