import React from 'react';
import style from './StoreHeader.module.scss';
import personCircle from '../../assets/profile.svg';
import patientList from '../../assets/patient-list.png';

type PropsType = {
	isAuth: boolean;
	logoUrl: string;
	onInvoiceClick: () => void;
};

const StoreHeader: React.FC<PropsType> = ({ isAuth, logoUrl, onInvoiceClick }) => {
	return (
		<div className={style.wrapper}>
			<div className={style.logo}>
				<img src={logoUrl} alt="store_logo" />
			</div>

			<div className={style.menuBlock}>
				{isAuth ? (
					<Card text={'Профиль'} logoUrl={personCircle} />
				) : (
					<Card text={'Войти'} logoUrl={personCircle} />
				)}
				<Card text={'Мой счёт'} logoUrl={patientList} onClick={onInvoiceClick} />
			</div>
		</div>
	);
};

export default StoreHeader;

type CardPropsType = {
	text: string;
	logoUrl: string;
	onClick?: () => void;
};

const Card: React.FC<CardPropsType> = ({ text, logoUrl, onClick }) => {
	return (
		<div className={style.item} onClick={onClick}>
			<div className={style.picture}>
				<img src={logoUrl} alt={'logo'} />
			</div>
			<div className={style.text}>{text}</div>
		</div>
	);
};
