import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Product from './Product';
import Preloader from '../assets/preloader/Preloader';
import style from './Product.module.scss';
import { toast } from 'react-toastify';
import { useProductStorage } from '../../zustand/ProductStorage';

const ProductContainer: React.FC = () => {
	const [showFullDescription, setShowFullDescription] = useState(false);
	const navigate = useNavigate();
	const { product, isLoading, error, fetchProduct } = useProductStorage();
	const { itemId } = useParams<{ itemId: string }>();

	useEffect(() => {
		if (itemId) {
			fetchProduct(itemId);
		}
	}, [itemId, fetchProduct]);

	useEffect(() => {
		if (error) {
			toast.error(error);
		}
	}, [error]);

	const handleBuyNow = () => {
		if (product) {
			navigate('/order/new');
		}
	};

	const toggleDescription = () => {
		setShowFullDescription((prevstate) => !prevstate);
	};

	if (isLoading) {
		return (
			<div className={style.preloader}>
				<Preloader />
			</div>
		);
	}

	if (!product || error) {
		return <></>;
	}

	return (
		<Product
			product={product}
			showFullDescription={showFullDescription}
			toggleDescriptionMode={toggleDescription}
			onBuyNowClick={handleBuyNow}
		/>
	);
};

export default ProductContainer;
