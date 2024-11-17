import React from 'react';
import PasswordChange from './PasswordChange';

const PasswordChangeContainer: React.FC = () => {
	return <PasswordChange changePassword={(password: string, newPassword: string) => ({})} />;
};

export default PasswordChangeContainer;
