import React from 'react';
import Logout from './Logout';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../../zustand/AuthStore';
import { useUserStore } from '../../../zustand/UserStore';

type PropsType = {
	onCancelClick: () => void;
};

const LogoutContainer: React.FC<PropsType> = ({ onCancelClick }) => {
	const { logout } = useAuthStore();
	const { clearUserData } = useUserStore();
	const navigator = useNavigate();

	const onLogoutClick = async () => {
		await logout();
		clearUserData();
		navigator('/login');
	};

	return <Logout onCancelClick={onCancelClick} onLogoutClick={onLogoutClick} />;
};

export default LogoutContainer;
