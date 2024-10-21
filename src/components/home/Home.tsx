import React from 'react';
import Header from '../header/Header';
import style from './Home.module.scss';
import StoreContainer from './store/StoreContainer';

type HomePropsType = {
	isAuth: boolean;
	onProfileClick: () => void;
	onHomeClick: () => void;
	onLoginClick: () => void;
};

const Home: React.FC<HomePropsType> = ({ isAuth, onProfileClick, onHomeClick, onLoginClick }) => {
	return (
		<div className={style.wrapper}>
			<Header
				isAuth={isAuth}
				onProfileClick={onProfileClick}
				onHomeClick={onHomeClick}
				onLoginClick={onLoginClick}
			/>
			<StoreContainer />
		</div>
	);
};

export default Home;
