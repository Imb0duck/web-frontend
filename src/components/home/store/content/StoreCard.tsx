import React from 'react';
import style from './StoreCard.module.scss';

interface StoreCardProps {
	name: string;
}

const StoreCard: React.FC<StoreCardProps> = ({ name }) => {
	return (
		<div className={style.storeCard}>
			<div className={style.storeImage}></div>
			<div className={style.storeName}>{name}</div>
		</div>
	);
};

export default StoreCard;
