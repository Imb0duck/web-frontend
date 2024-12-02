import React from 'react';
import style from './StoreCard.module.scss';

interface StoreCardProps {
	name: string;
	logoUrl?: string;
}

const StoreCard: React.FC<StoreCardProps> = ({ name, logoUrl }) => {
	return (
		<div className={style.storeCard}>
			<img src={logoUrl} alt={name} className={style.storeLogo} />
			<div className={style.storeName}>{name}</div>
		</div>
	);
};

export default StoreCard;
