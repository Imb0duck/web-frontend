import React from 'react';
import { useAuthStore } from '../../zustand/AuthStore';
import { useRegisterStore } from '../../zustand/RegisterStore';
import { NavLink } from 'react-router-dom';
import Register from './Register';

export const RegisterContainer: React.FC = () => {
	const { isFetching, setIsFetching, register } = useRegisterStore(),
		{ isAuth } = useAuthStore();

	const registerUser = async (
		firstName: string,
		lastName: string,
		login: string,
		birthdate: string,
		password: string,
	) => {
		await register(firstName, lastName, login, birthdate, password);
		setIsFetching(false);
	};

	return <Register isAuth={isAuth} isFetching={isFetching} registerUser={registerUser} />;
};

export const RegisterConfirm: React.FC = () => {
	return (
		<div>
			<p>
				Письмо для подтверждения регистрации отправлено. Если письмо не пришло, попробуйте
				восстановить пароль.
			</p>
			<NavLink to={'/login'}>На страницу входа</NavLink>
		</div>
	);
};
