import React from 'react';
import { useLoginStore } from '../../zustand/LoginStore';
import { useAuthStore } from '../../zustand/AuthStore';
import Login from './Login';
import { useUserStore } from '../../zustand/UserStore';

const LoginContainer: React.FC = () => {
	const { login, isFetching, isAuthError, errorMsg, setIsFetching, setErrorMsg } =
			useLoginStore(),
		{ getUserData, setIsAuth, isAuth } = useAuthStore();

	const { setUserData } = useUserStore();

	const loginUser = async (email: string, password: string) => {
		const isSuccess = await login(email, password);
		if (isSuccess) {
			const result = await getUserData();
			if (result) {
				setUserData(result);
				setIsAuth(true);
			} else {
				setErrorMsg('Произошла ошибка. Попробуйте еще раз');
			}
		} else {
			setErrorMsg('Неправильная почта или пароль');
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
