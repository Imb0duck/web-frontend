import React from 'react';
import style from './Profile.module.scss';
import UserData, { SocNetworkType } from './data/userdata/UserData';
import OrderCard from './data/order/OrderCard';
import { UserCardDataType } from './data/userdata/cards/UserCard';

type PropsType = {
	userData: UserCardDataType;
	requestedSeller: boolean;
	isSeller: boolean;
	onEditProfileClick: () => void;
	requestSellerRights: (text: string) => Promise<void>;
	tgData: SocNetworkType;
	vkData: SocNetworkType;
};

const Profile: React.FC<PropsType> = ({
	userData,
	isSeller,
	requestedSeller,
	requestSellerRights,
	onEditProfileClick,
	tgData,
	vkData,
}) => {
	const pseudoOrderEP = [
		{
			orderNumber: '672997-78f888-3054bf-b28b7d',
			shopName: 'А4 Super shop',
			date: '11 ноября 2024',
			status: 'В пути',
			statusGot: null,
			shopLogo:
				'https://pikuco.ru/upload/test_stable/8e2/8e20ddff2efc7971be74102d34e7d4b7.webp',
			products: [
				'https://ae04.alicdn.com/kf/S95621fde00864585a561b6ec41840b49l.jpg',
				'https://sun9-57.userapi.com/impf/c848524/v848524362/c869b/-sSZxmqdhiI.jpg' +
					'?size=1920x1080&quality=96&sign=b67107a2b449086463fd30cfb6f39504&type=album',
			],
			price: '9320',
		},
	];

	const pseudoArchiveOrderEP = [
		{
			orderNumber: '672997-78f888-3054bf-b28b7d',
			shopName: 'WindBerry',
			date: '9 ноября 2024',
			status: 'Доставлен',
			statusGot: '10 ноября 2024',
			shopLogo:
				'https://sun9-54.userapi.com/impf/c845217/v845217394/8bf10/ceOeBNcv7qM.jpg' +
				'?size=1620x2160&quality=96&sign=01851bd3f9595a4a2e6b38734ff71a25&type=album',
			products: [
				'https://ae04.alicdn.com/kf/Scce2fcfcdf24471697fda3d40a796ba0w.jpg_480x480.jpg',
				'https://ih1.redbubble.net/image.2523556309.0401/mug,standard,x1000,right-pad,750x1000,f8f8f8.jpg',
				'https://ih1.redbubble.net/image.2523556309.0401/mug,standard,x1000,right-pad,750x1000,f8f8f8.jpg',
				'https://ih1.redbubble.net/image.2523556309.0401/mug,standard,x1000,right-pad,750x1000,f8f8f8.jpg',
				'https://ih1.redbubble.net/image.2523556309.0401/mug,standard,x1000,right-pad,750x1000,f8f8f8.jpg',
			],
			price: '2000',
		},
	];

	return (
		<div className={style.wrapper}>
			<div className={style.content}>
				<UserData
					vkData={vkData}
					telegramData={tgData}
					isSeller={isSeller}
					requestedSeller={requestedSeller}
					requestSellerRights={requestSellerRights}
					onEditProfileClick={onEditProfileClick}
					userData={userData}
				/>
				<div className={style.ordersHeader}>Заказы</div>

				{pseudoOrderEP.length > 0 && (
					<div className={style.activeOrdersHeader}>Активные</div>
				)}

				{pseudoOrderEP.map((order, id) => (
					<div className={style.cardWrapper} key={id}>
						<OrderCard {...order} />
					</div>
				))}

				{pseudoArchiveOrderEP.length > 0 && (
					<div className={style.activeOrdersHeader}>Архив</div>
				)}

				{pseudoArchiveOrderEP.map((order, id) => (
					<div className={style.cardWrapper} key={id}>
						<OrderCard {...order} />
					</div>
				))}

				<footer></footer>
			</div>
		</div>
	);
};

export default Profile;
