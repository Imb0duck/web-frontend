import React from 'react';
import Header from './Header';
import { useNavigate } from 'react-router-dom';

type PropsType = {
	content?: JSX.Element;
};

const HeaderContainer: React.FC<PropsType> = ({ content }) => {
	const navigator = useNavigate();

	const onHomeClick = () => {
		navigator('/home');
	};

	return <Header onHomeClick={onHomeClick} content={content} />;
};

export default HeaderContainer;
