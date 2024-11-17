import React from 'react';
import style from './UserCard.module.scss';
import pencil from '../../../../../assets/pencil.svg';

type PropsType = {
	email: string;
	firstName: string | null;
	lastName: string | null;
	onEditProfileClick: () => void;
};

const UserCard: React.FC<PropsType> = ({ email, firstName, lastName, onEditProfileClick }) => {
	return (
		<div className={style.wrapper}>
			<div className={style.nameAndLetterWrapper}>
				<div className={style.letterBlock}>
					<div className={style.numberInCircle}>{firstName ? firstName[0] : ''}</div>
				</div>

				<div className={style.nameBlock}>
					<div className={style.noOverflow}>{firstName}</div>
					<div className={style.noOverflow}>{lastName}</div>
				</div>
			</div>

			<div className={style.dataBlock}>
				<div className={style.emailBlock}>
					<span className={style.emailSpan}>E-mail:</span>
					<span>{email}</span>
				</div>

				<div className={style.editBlock}>
					<div>Настройки профиля</div>
					<div>
						<img src={pencil} alt={pencil} onClick={onEditProfileClick} />{' '}
					</div>
				</div>
			</div>
		</div>
	);
};

export default UserCard;
