import React from 'react';
import { useRegisterStore } from '../../zustand/RegisterStore';
import Register from './Register';
import { ACCESS_TOKEN, REFRESH_TOKEN } from '../../api/API';
import { Navigate, useNavigate } from 'react-router-dom';

export const RegisterContainer: React.FC = () => {
	const { register } = useRegisterStore();
	const navigator = useNavigate();

	if (localStorage.getItem(ACCESS_TOKEN) != null && localStorage.getItem(REFRESH_TOKEN) != null) {
		return <Navigate to={'/profile'} />;
	}

	const onSuccessRegister = () => {
		navigator('/confirm');
	};

	return <Register registerUser={register} onSuccessRegister={onSuccessRegister} />;
};
