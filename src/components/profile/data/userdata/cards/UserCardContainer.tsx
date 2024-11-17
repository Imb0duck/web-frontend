import UserCard from './UserCard';
import { useUserStore } from '../../../../../zustand/UserStore';
import { useNavigate } from 'react-router-dom';

const UserCardContainer = () => {
	const { userData } = useUserStore();

	const decorateEmail = (email: string | null): string => {
		if (!email) {
			return '';
		}
		const loginLen = email.indexOf('@');

		if (loginLen < 0) {
			return '';
		}
		if (loginLen === 1) {
			return `*...*${email.substring(loginLen)}`;
		}
		return `${email[0]}*...*${email.substring(loginLen)}`;
	};

	const navigator = useNavigate();

	const onEditProfileClick = () => {
		navigator('/profile/settings');
	};

	return (
		<UserCard
			email={decorateEmail(userData.email)}
			firstName={userData.firstName}
			lastName={userData.lastName}
			onEditProfileClick={onEditProfileClick}
		/>
	);
};

export default UserCardContainer;
