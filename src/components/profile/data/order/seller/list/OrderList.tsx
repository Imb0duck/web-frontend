import style from './OrderList.module.scss';
import React, { useState } from 'react';
import { OrderInfoModel, OrderStatus } from '../../../../../../api/OrderApi';
import SellerOrderCard from '../SellerOrderCard';

type TabType = 'active' | 'archived';

type PropsType = {
	activeOrders: OrderInfoModel[];
	archivedOrders: OrderInfoModel[];
	onOrderClick: (orderId: string) => void;
};

const OrderList: React.FC<PropsType> = ({ activeOrders, archivedOrders, onOrderClick }) => {
	const [activeTab, setActiveTab] = useState<TabType>('active');
	activeOrders = [
		{
			orderId: '672997-78f888-3054bf-b28b7d',
			status: OrderStatus.Assembly,
			products: [
				{
					count: 1,
					id: '672997-78f888-3054bf-b28b7d',
					logoUrl: 'https://ae04.alicdn.com/kf/S95621fde00864585a561b6ec41840b49l.jpg',
					price: 5000,
					title: 'Хочу',
				},
				{
					count: 1,
					id: '672997-78f888-3054bf-b28b7с',
					logoUrl:
						'https://sun9-57.userapi.com/impf/c848524/v848524362/c869b/-sSZxmqdhiI.jpg' +
						'?size=1920x1080&quality=96&sign=b67107a2b449086463fd30cfb6f39504&type=album',
					price: 6000,
					title: 'сказать',
				},
			],
			totalPrice: 11000,
			storeId: '672997-78f888-3054bf-b28b7f',
			contactInfo: {
				lastFirstName: 'Вася Пупкин',
				phoneNumber: '+78005553535',
			},
			orderReceptionTimestamp: '2024-11-09T10:00:00.000Z',
			orderCreationTimestamp: '2024-11-09T10:00:00.000Z',
			deliveryAddress: {
				city: 'Москва',
				house: '1',
				postalCode: '123456',
				street: 'Московская',
				apartment: null,
			},
		},
	];

	archivedOrders = [
		{
			orderId: '672997-78f888-3054bf-b28b7e',
			status: OrderStatus.Received,
			products: [
				{
					count: 1,
					id: '672997-78f888-3054bf-b28b7f',
					logoUrl:
						'https://ae04.alicdn.com/kf/Scce2fcfcdf24471697fda3d40a796ba0w.jpg_480x480.jpg',
					price: 5000,
					title: 'этому',
				},
				{
					count: 1,
					id: '672997-78f888-3054bf-b28b7с',
					logoUrl:
						'https://ih1.redbubble.net/image.2523556309.0401/mug,standard,x1000,right-pad,750x1000,f8f8f8.jpg',
					price: 6000,
					title: 'ёбоному',
				},
				{
					count: 1,
					id: '672997-78f888-3054bf-b28b7с',
					logoUrl:
						'https://ih1.redbubble.net/image.2523556309.0401/mug,standard,x1000,right-pad,750x1000,f8f8f8.jpg',
					price: 6000,
					title: 'oбеме',
				},
			],
			totalPrice: 17000,
			storeId: '672997-78f888-3054bf-b28b7d',
			contactInfo: {
				lastFirstName: 'обеме',
				phoneNumber: '+78005553535',
			},
			orderReceptionTimestamp: '2024-11-09T10:00:00.000Z',
			orderCreationTimestamp: '2024-11-09T10:00:00.000Z',
			deliveryAddress: {
				city: 'Континент',
				house: '1',
				postalCode: '123456',
				street: 'Пушкина',
				apartment: null,
			},
		},
	];

	const handleTabChange = (tab: TabType) => {
		setActiveTab(tab);
	};

	return (
		<div className={style.wrapper}>
			<div className={style.content}>
				<h1>Заказы</h1>

				<div className={style.tabs}>
					<button
						onClick={() => handleTabChange('active')}
						disabled={activeTab === 'active'}
					>
						Активные
					</button>
					<button
						onClick={() => handleTabChange('archived')}
						disabled={activeTab === 'archived'}
					>
						Архивные
					</button>
				</div>

				{activeTab === 'active' && (
					<>
						{activeOrders.length === 0 && (
							<div className={style.placeholder}>Нет активных заказов</div>
						)}

						{activeOrders.map((order, id) => (
							<div className={style.cardWrapper} key={id}>
								<SellerOrderCard {...order} onOrderClick={onOrderClick} />
							</div>
						))}
					</>
				)}

				{activeTab === 'archived' && (
					<>
						{archivedOrders.length === 0 && (
							<div className={style.placeholder}>Нет архивных заказов</div>
						)}

						{archivedOrders.map((order, id) => (
							<div className={style.cardWrapper} key={id}>
								<SellerOrderCard {...order} onOrderClick={onOrderClick} />
							</div>
						))}
					</>
				)}
			</div>
		</div>
	);
};

export default OrderList;
