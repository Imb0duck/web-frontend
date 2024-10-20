import React from 'react';
import Store from './Store';

const StoreContainer: React.FC = () => {
	const stores = [
		{ id: 1, name: 'Стволы и пушки', logoUrl: 'logo1.png' },
		{ id: 2, name: 'Я - главный актер', logoUrl: 'logo2.png' },
		{ id: 3, name: 'Лавка Сыендука', logoUrl: 'logo3.png' },
		{ id: 4, name: 'Влад А4 shop', logoUrl: 'logo4.png' },
		{ id: 5, name: 'Баня Вали Карнавал', logoUrl: 'logo5.png' },
		{ id: 6, name: 'Неженка', logoUrl: 'logo6.png' },
		{ id: 7, name: 'Несчастный', logoUrl: 'logo7.png' },
		{ id: 8, name: 'Стас-соблазнитель', logoUrl: 'logo8.png' },
		{ id: 9, name: 'Однорукий пеликан', logoUrl: 'logo9.png' },
		{ id: 10, name: 'Эрик Косарь', logoUrl: 'logo10.png' },
		{ id: 11, name: 'Игнат Сергей', logoUrl: 'logo11.png' },
		{ id: 12, name: 'Просроченный маг', logoUrl: 'logo12.png' },
		{ id: 13, name: 'Сладострастный', logoUrl: 'logo13.png' },
		{ id: 14, name: 'ТОСМ 0+', logoUrl: 'logo14.png' },
		{ id: 15, name: 'Сарай Флаттершай', logoUrl: 'logo15.png' },
		{ id: 16, name: 'VJLINK', logoUrl: 'logo16.png' },
		{ id: 17, name: 'Итпедия', logoUrl: 'logo17.png' },
		{ id: 18, name: 'Красный', logoUrl: 'logo18.png' },
	];
	return <Store stores={stores} />;
};

export default StoreContainer;
