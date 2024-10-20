import React from 'react';
import style from './Header.module.scss';
import search from '../../assets/search.svg';
import person_circle from '../../assets/profile.svg';

type HeaderPropsType = {
	isAuth: boolean;
	onProfileClick: () => void;
	onHomeClick: () => void;
	onLoginClick: () => void;
};

const Header: React.FC<HeaderPropsType> = ({
	isAuth,
	onProfileClick,
	onHomeClick,
	onLoginClick,
}) => {
	return (
		<div className={style.header}>
			<div className={style.nameBlock}>
				<h1 onClick={onHomeClick}>FANFARE</h1>
			</div>
			<div className={style.searchWrapper}>
				<input type="text" placeholder="Поиск магазина" className={style.searchInput} />
				<button className={style.searchButton}>
					<img src={search} alt="search" />
				</button>
			</div>
			<div className={style.profileButton} onClick={isAuth ? onProfileClick : onLoginClick}>
				<img src={person_circle} alt="profile" />
				<div>{isAuth ? 'Личный кабинет' : 'Войти'}</div>
			</div>
		</div>
	);
};

export default Header;
