import React from 'react';
import style from './MainHeader.module.scss';
import search from '../../assets/search.svg';

type HeaderPropsType = {
	onHomeClick: () => void;
	// eslint-disable-next-line @typescript-eslint/naming-convention
	content?: JSX.Element;
};

const MainHeader: React.FC<HeaderPropsType> = ({
	onHomeClick,
	// eslint-disable-next-line @typescript-eslint/naming-convention
	content,
}) => {
	return (
		<div className={style.header}>
			<div className={style.nameBlock}>
				<h1 onClick={onHomeClick}>FANFARE</h1>
			</div>

			<div className={style.searchWrapper}>
				<input type="text" placeholder="Поиск магазина" />
				<button>
					<img src={search} alt="search" />
				</button>
			</div>

			<div className={style.content}>{content}</div>
		</div>
	);
};

export default MainHeader;
