import UserCard from './UserCard';
import { useUserStore } from '../../../../zustand/UserStore';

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

	return (
		<UserCard
			email={decorateEmail(userData.email)}
			firstName={userData.first_name}
			lastName={userData.last_name}
		/>
	);
};

export default UserCardContainer;
