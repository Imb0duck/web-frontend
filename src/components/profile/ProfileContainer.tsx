import React, { useEffect } from 'react';
import Profile from './Profile';
import { useAuthStore } from '../../zustand/AuthStore';
import { useNavigate } from 'react-router-dom';

const ProfileContainer: React.FC = () => {
	const { isAuth } = useAuthStore();
	const navigator = useNavigate();

	useEffect(() => {
		if (!isAuth) {
			navigator('/login');
		} // TODO: ПЕРЕДЕЛАТЬ
	});

	return <Profile />;
};

export default ProfileContainer;
