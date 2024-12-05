import React from 'react';
import style from './Store.module.scss';
import noLogo from '../../assets/no-logo.svg';

const obeme = 'https://pikuco.ru/upload/test_stable/8e2/8e20ddff2efc7971be74102d34e7d4b7.webp';

const Store: React.FC = () => {
	return (
		<div className={style.pageWrapper}>
			<div className={style.wrapper}>
				<div className={style.products}>
					<ProductCard price={10000} name={'Хочу'} logoUrl={obeme} />
					<ProductCard price={10000} name={'Сказать'} logoUrl={obeme} />
					<ProductCard price={10000} name={'Этому'} logoUrl={obeme} />
					<ProductCard price={10000} name={'Ёбаному'} logoUrl={obeme} />
					<ProductCard price={10000} name={'Обэмэ'} logoUrl={obeme} />
					<ProductCard price={10000} name={'Нахуй.'} logoUrl={obeme} />
					<ProductCard price={10000} name={'Ёбаный'} logoUrl={obeme} />
					<ProductCard price={10000} name={'Ты'} logoUrl={obeme} />
					<ProductCard price={10000} name={'Козёл'} logoUrl={obeme} />
					<ProductCard price={10000} name={'Нахуй'} logoUrl={obeme} />
					<ProductCard price={10000} name={'Черножопый'} logoUrl={obeme} />
					<ProductCard price={10000} name={'Блять!!!'} logoUrl={obeme} />
					<ProductCard price={10000} name={'Был'} logoUrl={obeme} />
					<ProductCard price={10000} name={'Бы'} logoUrl={obeme} />
					<ProductCard price={10000} name={'Ты'} logoUrl={obeme} />
					<ProductCard price={10000} name={'Человек'} logoUrl={obeme} />
					<ProductCard price={10000} name={'Нахуй'} logoUrl={obeme} />
				</div>
			</div>
			<footer />
		</div>
	);
};

export default Store;

type ProductCardType = {
	logoUrl?: string;
	price: number;
	name: string;
};

const ProductCard: React.FC<ProductCardType> = ({ logoUrl, price, name }) => {
	const decoratePrice = (price: number): string => {
		return new Intl.NumberFormat('ru-RU').format(price);
	};

	return (
		<div className={style.product}>
			<div className={style.card}>
				<div className={style.image}>
					<img src={logoUrl ?? noLogo} alt={'product_logo'} />
				</div>
				<div className={style.price}>{`${decoratePrice(price)} ₽`}</div>
				<div className={style.name}>{name}</div>
			</div>
		</div>
	);
};
