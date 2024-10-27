import React from 'react';
import { useAuthStore } from '../../zustand/AuthStore';
import { useRegisterStore } from '../../zustand/RegisterStore';
import Register from './Register';
import style from './register.module.scss';
import Logo from '../assets/header/Logo';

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
		<div className={style.confirmPage}>
			<Logo />

			<p>
				Проверьте вашу почту для подтверждения аккаунта. Если в течение продолжительного
				времени письмо не придёт, восстановите пароль.
			</p>
		</div>
	);
};
