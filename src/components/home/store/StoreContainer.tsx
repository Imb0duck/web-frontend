import React, { useEffect, useState } from 'react';
import Store from './Store';
import type { StoreType } from './Store';
import { useHomeStore } from '../../../zustand/HomeStore';
import Preloader from '../../assets/preloader/Preloader';
import style from './Store.module.scss';
import { ToastContainer, toast } from 'react-toastify';

const StoreContainer: React.FC = () => {
	const { stores, isLoading, error, fetchStores } = useHomeStore();

	useEffect(() => {
		fetchStores();
	}, [fetchStores]);

	if (isLoading) {
		return (
			<div style={style.preloader}>
				<Preloader />
			</div>
		);
	}

	if (error) {
		toast.error(error);
		return <></>;
	}

	return <Store stores={stores} />;
};

export default StoreContainer;
