import React, { useEffect } from 'react';
import StoreCreation from './StoreCreation';
import { useNavigate } from 'react-router-dom';
import { userApi } from '../../../api/API';
import { useUserStore } from '../../../zustand/UserStore';
import { useStoreCreationStore } from '../../../zustand/StoreCreationStore';
import { useTgStore } from '../../../zustand/TgStore';
import { useVkStore } from '../../../zustand/VkStore';

const StoreCreationContainer: React.FC = () => {
	const { userData, setUserData } = useUserStore();
	const { creationStoreId, setLogo, createStore } = useStoreCreationStore();
	const { createTgChannelActivity } = useTgStore();
	const { createVkGroupActivity } = useVkStore();
	const navigator = useNavigate();

	useEffect(() => {
		if (!userData) {
			userApi.users.getMeInfo().then(({ data }) => {
				setUserData(data);
				if (!data.isSeller) {
					navigator('/profile');
				}
			});
		} else if (!userData.isSeller) {
			navigator('/profile');
		}
	}, [navigator, setUserData, userData]);

	const handleCancel = () => navigator('/profile');

	return (
		<StoreCreation
			creationStoreId={creationStoreId}
			setLogo={setLogo}
			createStore={createStore}
			createTgChannelActivity={createTgChannelActivity}
			createVkGroupActivity={createVkGroupActivity}
			onCancel={handleCancel}
		/>
	);
};

export default StoreCreationContainer;
