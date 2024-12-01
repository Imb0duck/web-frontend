import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import LoginContainer from './components/login/LoginContainer';
import HomeContainer from './components/home/HomeContainer';
import style from './App.module.scss';
import { RegisterContainer } from './components/register/RegisterContainer';
import EmailVerificationContainer from './components/emailverification/EmailVerificationContainer';
import { AxiosInstance } from './api/API';
import ProfileContainer from './components/profile/ProfileContainer';
import PageNotFound from './components/pagenotfound/PageNotFound';
import ProfileSettingsContainer from './components/profile/settings/ProfileSettingsContainer';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import HeaderContainer from './components/header/HeaderContainer';
import RegisterConfirmation from './components/register/RegistorConfirmation';
import StoreCreationContainer from './components/store/creation/StoreCreationContainer';

const AppContainer: React.FC = () => {
	return (
		<AxiosInstance>
			<App />
		</AxiosInstance>
	);
};

const App: React.FC = () => {
	return (
		<div>
			<BrowserRouter
				future={{
					// eslint-disable-next-line @typescript-eslint/naming-convention
					v7_startTransition: true,
				}}
			>
				<Routes>
					<Route path={'/'} element={<Navigate to={'/home'} />} />
					<Route
						path={'/email-verification/:code'}
						element={
							<div className={style.registrationFinalPage}>
								<EmailVerificationContainer />
							</div>
						}
					/>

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
							<div className={style.registrationFinalPage}>
								<RegisterConfirmation />
							</div>
						}
					/>
					<Route path={'/home'} element={<HomeContainer />} />
					<Route
						path={'/profile'}
						element={
							<div className={style.pageWithDefaultHeader}>
								<HeaderContainer />
								<ProfileContainer />
							</div>
						}
					/>
					<Route
						path={'/profile/settings'}
						element={
							<div className={style.pageWithDefaultHeader}>
								<HeaderContainer />
								<ProfileSettingsContainer />
							</div>
						}
					/>
					<Route
						path={'/store/new'}
						element={
							<div className={style.storeCreationPage}>
								<StoreCreationContainer />
							</div>
						}
					/>
					<Route path={'/404'} element={<PageNotFound />} />
					<Route path={'*'} element={<Navigate to={'/404'} />} />
				</Routes>
			</BrowserRouter>

			<ToastContainer
				position="bottom-center"
				autoClose={5000}
				hideProgressBar={false}
				newestOnTop={false}
				closeOnClick
				rtl={false}
				pauseOnFocusLoss
				draggable
				pauseOnHover
				theme="light"
			/>
		</div>
	);
};

export default AppContainer;
