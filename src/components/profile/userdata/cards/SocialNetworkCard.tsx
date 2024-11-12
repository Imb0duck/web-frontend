import React from 'react';
import style from './SocialNetworkCard.module.scss';

type PropsType = {
	socNetworkName: string;
	userName: string | void;
	onLogoutClick: () => void;
};

const SocialNetworkCard: React.FC<PropsType> = ({ socNetworkName, userName, onLogoutClick }) => {
	return (
		<div className={style.wrapper}>
			<div className={style.name}>{socNetworkName}</div>
			<div className={style.numberInCircleWrapper}>
				<div className={style.numberInCircle}>{userName ? userName[0] : ''}</div>
			</div>
			<div className={style.userNameWrapper}>
				<div className={style.userName}>{userName ?? ''}</div>
			</div>

			<div className={style.logout}>
				<button onClick={onLogoutClick}>Выйти</button>
			</div>
		</div>
	);
};

export default SocialNetworkCard;
