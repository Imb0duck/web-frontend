import React from 'react';
import { useAuthStore } from '../../zustand/AuthStore';
import Login from './Login';
import { ACCESS_TOKEN, REFRESH_TOKEN } from '../../api/API';
import { Navigate, useNavigate } from 'react-router-dom';

const LoginContainer = () => {
	const { login } = useAuthStore();
	const navigator = useNavigate();
	if (localStorage.getItem(ACCESS_TOKEN) != null && localStorage.getItem(REFRESH_TOKEN) != null) {
		return <Navigate to={'/profile'} />;
	}

	const onSuccessLogin = () => {
		navigator('/profile');
	};

	return (
		<Login
			loginUser={login}
			registerRedirectLink={'/register'}
			onSuccessLogin={onSuccessLogin}
		/>
	);
};

export default LoginContainer;
