import React from 'react';
import { useNavigate } from 'react-router-dom';
import Profile from './Profile';

const ProfileContainer: React.FC = () => {
	const navigator = useNavigate();

	const handleNavigateToHome = () => {
		navigator('/home');
	};

	return <Profile onHomeClick={handleNavigateToHome} />;
};

export default ProfileContainer;
