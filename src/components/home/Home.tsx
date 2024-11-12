import React from 'react';
import style from './Home.module.scss';
import StoreContainer from './store/StoreContainer';
import Header from '../header/Header';
import LoginOrProfile from '../header/templates/LoginOrProfile';

type HomePropsType = {
	isAuth: boolean;
	onProfileClick: () => void;
	onHomeClick: () => void;
	onLoginClick: () => void;
};

const Home: React.FC<HomePropsType> = ({ isAuth, onProfileClick, onHomeClick, onLoginClick }) => {
	const content = (
		<LoginOrProfile
			isAuth={isAuth}
			onProfileClick={onProfileClick}
			onLoginClick={onLoginClick}
		/>
	);
	return (
		<div className={style.wrapper}>
			<header>
				<Header onHomeClick={onHomeClick} Content={content} />
			</header>
			<StoreContainer />
		</div>
	);
};

export default Home;
