import React from 'react';
import Home from './Home';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../zustand/AuthStore';

const HomeContainer: React.FC = () => {
	const { isAuth } = useAuthStore(); // TODO: Убрать заглушку.

	const navigator = useNavigate();

	const handleNavigateToProfile = () => {
		navigator('/profile');
	};

	const handleNavigateToHome = () => {
		navigator('/home');
	};

	const handleNavigateToLogin = () => {
		navigator('/login');
	};

	return (
		<Home
			isAuth={isAuth}
			onProfileClick={handleNavigateToProfile}
			onHomeClick={handleNavigateToHome}
			onLoginClick={handleNavigateToLogin}
		/>
	);
};

export default HomeContainer;
