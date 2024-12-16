import React, { useState } from 'react';
import { useOrderStorage } from '../../zustand/OrderStorage';
import { useNavigate } from 'react-router-dom';
import { ACCESS_TOKEN, REFRESH_TOKEN } from '../../api/API';
import { OrderStatus } from '../../api/OrderApi';
import Order from './Order';
import CancelOrder from './cancel/CancelOrder';
import Modal from '../assets/modal/Modal';

const OrderContainer: React.FC = () => {
	const isAuth =
		localStorage.getItem(ACCESS_TOKEN) != null && localStorage.getItem(REFRESH_TOKEN) != null;
	const { order, cancelOrder, proceedOrder } = useOrderStorage();
	const [isModalOpen, setModalOpen] = useState(false);
	const [role, setRole] = useState<'buyer' | 'seller'>('buyer');
	const storeTitle = 'Хочу нажраться';

	const orderData = {
		contactInfo: {
			lastFirstName: 'Kondrenko Kirill',
			phoneNumber: '+71234567890',
		},
		deliveryAddress: {
			apartment: null,
			city: 'string',
			house: 'string',
			postalCode: '630090',
			street: 'string',
		},
		orderCreationTimestamp: '2024-12-12T18:46:07.590Z',
		orderReceptionTimestamp: null,
		orderId: 'cdaaba77-8c05-4e17-83bb-b6867e13d188',
		status: OrderStatus.Created,
		storeId: '672f3785db934d9b84beaafd',
		totalPrice: 999999999,
		products: [
			{
				count: 1,
				id: '67299778f8883054bfb28b7d',
				logoUrl: '/src/assets/no-logo.svg',
				price: 999999999,
				title: 'Этот градиент - говно',
			},
			{
				count: 1,
				id: '67299778f8883054b28b7d',
				logoUrl: '/src/assets/no-logo.svg',
				price: 999999999,
				title: 'И с текстом пиздос',
			},
			{
				count: 1,
				id: '67299778f888305b7d',
				logoUrl: '/src/assets/no-logo.svg',
				price: 999999999,
				title: 'Опять отступы на калькуляторе считать',
			},
			{
				count: 1,
				id: '67299778883054bfb28b7d',
				logoUrl: '/src/assets/no-logo.svg',
				price: 999999999,
				title: 'И телефон по любому скажут регулярками хуярить',
			},
			{
				count: 1,
				id: '679778f8883054bfb28b7d',
				logoUrl: '/src/assets/no-logo.svg',
				price: 999999999,
				title: 'Ёбана в рот этот дизайн',
			},
			{
				count: 1,
				id: '299778f8883054bfb28b7d',
				logoUrl: '/src/assets/no-logo.svg',
				price: 999999999,
				title: 'Линтер мозги ебёт',
			},
			{
				count: 1,
				id: '78f8883054bfb28b7d',
				logoUrl: '/src/assets/no-logo.svg',
				price: 999999999,
				title: '4 марафон за неделю',
			},
			{
				count: 1,
				id: '6729973054bfb28b7d',
				logoUrl: '/src/assets/no-logo.svg',
				price: 999999999,
				title: 'В крови один таурин',
			},
			{
				count: 1,
				id: '67299778f8883054bf7d',
				logoUrl: '/src/assets/no-logo.svg',
				price: 999999999,
				title: 'Реально нажрусь после сдачи',
			},
		],
	};

	const navigator = useNavigate();

	const handleNavigateToProfile = () => {
		navigator('/profile');
	};

	const handleNavigateToLogin = () => {
		navigator('/login');
	};

	const handleCancelOrder = () => {
		setModalOpen(true);
	};

	const handleConfirmCancel = () => {
		setModalOpen(false);
	};

	const handleCloseModal = () => {
		setModalOpen(false);
	};

	return (
		<>
			<Order
				order={orderData}
				role={role}
				storeName={storeTitle}
				isAuth={isAuth}
				onProfileClick={handleNavigateToProfile}
				onLoginClick={handleNavigateToLogin}
				onCancelOrder={handleCancelOrder}
				onProceedOrder={proceedOrder}
			/>
			<Modal active={isModalOpen} setActive={setModalOpen}>
				<CancelOrder onClose={handleCloseModal} onConfirm={handleConfirmCancel} />
			</Modal>
		</>
	);
};

export default OrderContainer;
