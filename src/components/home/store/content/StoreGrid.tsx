import React from 'react';
import StoreCard from './StoreCard';
import style from './StoreGrid.module.scss';
import type { StoreType } from '../Store';

type StoreGridPropsType = {
	stores: StoreType[];
};

const StoreGrid: React.FC<StoreGridPropsType> = ({ stores }) => {
	return (
		<div className={style.storeGrid}>
			{stores.map((store) => (
				<StoreCard key={store.id} name={store.name} logoUrl={store.logoUrl} />
			))}
		</div>
	);
};

export default StoreGrid;
