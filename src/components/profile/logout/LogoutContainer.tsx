import React from 'react';
import Logout from './Logout';
import { ACCESS_TOKEN, authApi, REFRESH_TOKEN } from '../../../api/API';
import { useNavigate } from 'react-router-dom';

type PropsType = {
	onCancelClick: () => void;
};

const LogoutContainer: React.FC<PropsType> = ({ onCancelClick }) => {
	const navigator = useNavigate();

	const onLogoutClick = async () => {
		const token = localStorage.getItem(REFRESH_TOKEN);
		if (!token) {
			localStorage.removeItem(ACCESS_TOKEN);
			navigator('/login');
			return;
		}
		try {
			await authApi.auth.postLogout({ refreshToken: token });
		} catch (ignored) {
			/* empty */
		}

		localStorage.removeItem(ACCESS_TOKEN);
		localStorage.removeItem(REFRESH_TOKEN);
		navigator('/login');
		return;
	};

	return <Logout onCancelClick={onCancelClick} onLogoutClick={onLogoutClick} />;
};

export default LogoutContainer;
