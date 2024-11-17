import React from 'react';
import UserCardContainer from './cards/UserCardContainer';
import style from './UserData.module.scss';
import SocialNetworkCard from './cards/SocialNetworkCard';
import UnauthorizedSocialNetworkCard from './cards/UnauthorizedSocialNetworkCard';

export type SocNetworkType = {
	username: string | null;
	onLogout: () => void;
	onConfirm: (id: string) => void;
};

type PropsType = {
	vkData: SocNetworkType;
	telegramData: SocNetworkType;
	haveSellerRights: boolean;
};

const UserData: React.FC<PropsType> = ({ vkData, telegramData, haveSellerRights }) => {
	return (
		<div className={style.wrapper}>
			<div className={style.userCardWrapper}>
				<div className={style.card}>
					<UserCardContainer />
				</div>
				{!haveSellerRights && (
					<div className={style.sellerButton}>
						<button>Запросить статус продавца</button>
					</div>
				)}
			</div>

			<div className={style.socNetworks}>
				<div className={style.cardPaddingWrapper}>
					<div className={style.socNetCard}>
						{telegramData.username ? (
							<SocialNetworkCard
								socNetworkName={'Telegram'}
								userName={telegramData.username}
								onLogoutClick={telegramData.onLogout}
							/>
						) : (
							<UnauthorizedSocialNetworkCard
								socNetworkName={'Telegram'}
								sendRequest={telegramData.onConfirm}
							/>
						)}
					</div>
				</div>
				<div className={style.socNetCard}>
					{vkData.username ? (
						<SocialNetworkCard
							socNetworkName={'ВКонтакте'}
							userName={vkData.username}
							onLogoutClick={vkData.onLogout}
						/>
					) : (
						<UnauthorizedSocialNetworkCard
							socNetworkName={'ВКонтакте'}
							sendRequest={vkData.onConfirm}
						/>
					)}
				</div>
			</div>
		</div>
	);
};

export default UserData;
