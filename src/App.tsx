import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import LoginContainer from './components/login/LoginContainer';
import HomeContainer from './components/home/HomeContainer';
import style from './App.module.scss';
import { RegisterConfirm, RegisterContainer } from './components/register/RegisterContainer';

const App: React.FC = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route
					path={'/login'}
					element={
						<div className={style.loginPage}>
							<LoginContainer />
						</div>
					}
				/>
				<Route
					path={'/register'}
					element={
						<div className={style.registerPage}>
							<RegisterContainer />
						</div>
					}
				/>
				<Route
					path={'/confirm'}
					element={
						<div className={style.registerPage}>
							<RegisterConfirm />
						</div>
					}
				/>
				<Route
					path={'/home'}
					element={
						<div className={style.homePage}>
							<HomeContainer />
						</div>
					}
				/>
				<Route path={'*'} element={<Navigate to={'/login'} />} />
			</Routes>
		</BrowserRouter>
	);
};

export default App;
