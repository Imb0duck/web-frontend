import React from 'react';
import ProductPageHeader from './ProductPageHeader';
import { ACCESS_TOKEN, REFRESH_TOKEN } from '../../api/API';

type PropsType = {
	logo: string;
};

const ProductPageHeaderContainer: React.FC<PropsType> = ({ logo }) => {
	const isAuth =
		localStorage.getItem(ACCESS_TOKEN) != null && localStorage.getItem(REFRESH_TOKEN) != null;
	return <ProductPageHeader isAuth={isAuth} logoUrl={logo} />;
};

export default ProductPageHeaderContainer;
