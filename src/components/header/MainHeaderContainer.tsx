import React from 'react';
import MainHeader from './MainHeader';
import { useNavigate } from 'react-router-dom';

type PropsType = {
	content?: JSX.Element;
};

const MainHeaderContainer: React.FC<PropsType> = ({ content }) => {
	const navigator = useNavigate();

	const onHomeClick = () => {
		navigator('/home');
	};

	return <MainHeader onHomeClick={onHomeClick} content={content} />;
};

export default MainHeaderContainer;
