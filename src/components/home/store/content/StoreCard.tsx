import React from 'react';
import style from './StoreCard.module.scss';

interface StoreCardProps {
	name: string;
	logoUrl?: string;
}

const StoreCard: React.FC<StoreCardProps> = ({ name, logoUrl }) => {
	return (
		<div className={style.storeCard}>
			<div className={style.storeImage}>
				<img src={logoUrl} alt={name} />
			</div>
			<div className={style.storeName}>{name}</div>
		</div>
	);
};

export default StoreCard;
