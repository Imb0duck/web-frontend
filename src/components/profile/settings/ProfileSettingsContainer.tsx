import React, { useEffect } from 'react';
import ProfileSettings from './ProfileSettings';
import { useUserStore } from '../../../zustand/UserStore';
import { useAuthStore } from '../../../zustand/AuthStore';
import { useNavigate } from 'react-router-dom';

const ProfileSettingsContainer: React.FC = () => {
	const { userData } = useUserStore();
	const { isAuth } = useAuthStore();
	const navigator = useNavigate();

	useEffect(() => {
		if (!isAuth) {
			navigator('/login');
		} // TODO: ПЕРЕДЕЛАТЬ
	});

	return <ProfileSettings {...userData} registerDate={'10.11.2024'} />;
};

export default ProfileSettingsContainer;
