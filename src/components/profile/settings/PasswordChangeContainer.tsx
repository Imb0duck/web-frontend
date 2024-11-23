import React from 'react';
import PasswordChange from './PasswordChange';
import { useUserStore } from '../../../zustand/UserStore';

const PasswordChangeContainer: React.FC = () => {
	const { changePassword } = useUserStore();
	return <PasswordChange changePassword={changePassword} />;
};

export default PasswordChangeContainer;
