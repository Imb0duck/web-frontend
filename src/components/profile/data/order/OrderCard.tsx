import React from 'react';
import style from './OrderCard.module.scss';
import { logoFallback } from '../../../../utils/utils';

type PropsType = {
	orderNumber: string;
	date: string;
	shopLogo: string;
	shopName: string;
	status: string;
	statusGot: string | null;
	price: string;
	products: Array<string>;
};

const OrderCard: React.FC<PropsType> = ({
	orderNumber,
	date,
	shopLogo,
	shopName,
	status,
	statusGot,
	price,
	products,
}) => {
	return (
		<div className={style.wrapper}>
			<div className={style.header}>
				<div className={style.orderHeaderDataBlock}>
					<div className={style.orderNumber}>{`Заказ ${orderNumber}`}</div>
					<div className={style.date}>{`От ${date}`}</div>
				</div>

				<div className={style.shopNameAndLogoWrapper}>
					<div className={style.logo}>
						<img src={shopLogo} onError={logoFallback} alt={'logo'} />
					</div>
					<div className={style.shopName}>
						<span>{shopName}</span>
					</div>
				</div>
			</div>
			<div className={style.orderDataMainWrapper}>
				<div className={style.orderDataWrapper}>
					<div>
						<div className={style.status}>Статус: {status}</div>

						{statusGot && (
							<div className={style.statusGot}>{`Получен: ${statusGot}`}</div>
						)}
					</div>

					<div className={style.price}>{`${price} ₽`}</div>
				</div>
				<div className={style.products}>
					{products.map((product, id) => (
						<img src={product} onError={logoFallback} alt={'product'} key={id} />
					))}
				</div>
			</div>
		</div>
	);
};

export default OrderCard;
