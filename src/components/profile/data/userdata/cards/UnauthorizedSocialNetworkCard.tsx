import React, { useState } from 'react';
import style from './UnauthorizedSocialNetworkCard.module.scss';

type PropsType = {
	socNetworkName: string;
	sendRequest: (id: string) => void;
};

const UnauthorizedSocialNetworkCard: React.FC<PropsType> = ({ socNetworkName, sendRequest }) => {
	const [inputData, setInputData] = useState('');

	const onInputDataChange = (e: React.FormEvent<HTMLInputElement>) => {
		setInputData(e.currentTarget.value);
	};

	const onConfirmClick = () => {
		sendRequest(inputData);
		setInputData('');
	};

	return (
		<div className={style.wrapper}>
			<div className={style.name}>{socNetworkName}</div>
			<div className={style.idInput}>
				<input
					placeholder={'Введите ваш ID'}
					onChange={onInputDataChange}
					value={inputData}
				/>
			</div>
			<div className={style.submitBtn}>
				<button onClick={onConfirmClick}>Подтвердить</button>
			</div>
		</div>
	);
};

export default UnauthorizedSocialNetworkCard;
