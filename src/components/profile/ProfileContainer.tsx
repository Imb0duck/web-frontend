import React, { useEffect } from 'react';
import Profile from './Profile';
import { useUserStorage } from '../../zustand/UserStorage';
import { userApi } from '../../api/API';
import Preloader from '../assets/preloader/Preloader';
import style from './Profile.module.scss';
import { useNavigate } from 'react-router-dom';
import { SocNetworkType } from './data/userdata/UserData';
import { UserCardDataType } from './data/userdata/cards/UserCard';

const ProfileContainer: React.FC = () => {
	const {
		setUserData,
		userData,
		telegramLogin,
		telegramLogout,
		vkLogin,
		vkLogout,
		requestedSeller,
		requestSellerRights,
	} = useUserStorage();
	const navigator = useNavigate();
	useEffect(() => {
		if (userData == null) {
			userApi.users
				.getMeInfo()
				.then((response) => {
					setUserData(response.data);
				})
				.catch(() => ({}));
		}
	}, [setUserData, userData]);

	if (!userData) {
		return (
			<div className={style.preloader}>
				<Preloader />
			</div>
		);
	}

	const onEditProfileClick = () => {
		navigator('/profile/settings');
	};

	const tgData: SocNetworkType = {
		id: userData.tgId,
		login: telegramLogin,
		logout: telegramLogout,
	};

	const vkData: SocNetworkType = {
		id: userData.vkId,
		login: vkLogin,
		logout: vkLogout,
	};

	const userDataCard: UserCardDataType = {
		firstName: userData.firstName,
		lastName: userData.lastName,
		email: userData.email,
	};

	return (
		<Profile
			userData={userDataCard}
			isSeller={userData.isSeller}
			requestedSeller={requestedSeller}
			requestSellerRights={requestSellerRights}
			onEditProfileClick={onEditProfileClick}
			tgData={tgData}
			vkData={vkData}
		/>
	);
};

export default ProfileContainer;
