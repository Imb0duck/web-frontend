import React from 'react';
import style from './UserData.module.scss';
import SocialNetworkCard from './cards/SocialNetworkCard';
import UnauthorizedSocialNetworkCard from './cards/UnauthorizedSocialNetworkCard';
import UserCard, { UserCardDataType } from './cards/UserCard';

export type SocNetworkType = {
	id?: number | null;
	login: (id: number) => Promise<string | null>;
	logout: () => Promise<void>;
};

type PropsType = {
	vkData: SocNetworkType;
	telegramData: SocNetworkType;
	isSeller: boolean;
	onEditProfileClick: () => void;
	userData: UserCardDataType;
};

const UserData: React.FC<PropsType> = ({
	vkData,
	telegramData,
	isSeller,
	onEditProfileClick,
	userData,
}) => {
	return (
		<div className={style.wrapper}>
			<div className={style.userCardWrapper}>
				<div className={style.card}>
					<UserCard data={userData} onEditProfileClick={onEditProfileClick} />
				</div>
				{!isSeller && (
					<div className={style.sellerButton}>
						<button>Запросить статус продавца</button>
					</div>
				)}
			</div>

			<div className={style.socNetworks}>
				<div className={style.cardPaddingWrapper}>
					<div className={style.socNetCard}>
						{telegramData.id ? (
							<SocialNetworkCard
								socNetworkName={'Telegram'}
								id={telegramData.id}
								logout={telegramData.logout}
							/>
						) : (
							<UnauthorizedSocialNetworkCard
								socNetworkName={'Telegram'}
								login={telegramData.login}
							/>
						)}
					</div>
				</div>
				<div className={style.socNetCard}>
					{vkData.id ? (
						<SocialNetworkCard
							socNetworkName={'ВКонтакте'}
							id={vkData.id}
							logout={vkData.logout}
						/>
					) : (
						<UnauthorizedSocialNetworkCard
							socNetworkName={'ВКонтакте'}
							login={vkData.login}
						/>
					)}
				</div>
			</div>
		</div>
	);
};

export default UserData;
