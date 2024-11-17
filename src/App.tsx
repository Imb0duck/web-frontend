import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import LoginContainer from './components/login/LoginContainer';
import HomeContainer from './components/home/HomeContainer';
import style from './App.module.scss';
import { RegisterConfirm, RegisterContainer } from './components/register/RegisterContainer';
import EmailVerificationContainer from './components/emailverification/EmailVerificationContainer';
import { AxiosInstance, userApi } from './api/API';
import { useAppStore } from './zustand/AppStore';
import { useAuthStore } from './zustand/AuthStore';
import { useUserStore } from './zustand/UserStore';
import ProfileContainer from './components/profile/ProfileContainer';
import PageNotFound from './components/pagenotfound/PageNotFound';
import ProfileSettingsContainer from './components/profile/settings/ProfileSettingsContainer';

const AppContainer: React.FC = () => {
	return (
		<AxiosInstance>
			<App />
		</AxiosInstance>
	);
};

const App: React.FC = () => {
	const { isInitialized, setIsInitialized } = useAppStore();
	const { setIsAuth } = useAuthStore();
	const { setUserData } = useUserStore();

	useEffect(() => {
		const fetchData = async () => {
			try {
				const response = await userApi.users.getMeInfo();
				setUserData(response.data.user);
				setIsAuth(true);
			} catch (e) {
				// we end up here when request auth/me faulted with code 401 (or 422) in that case we must set flag and do nothing because initialization ended
			} finally {
				setIsInitialized(true);
			}
		};

		fetchData().then(() => ({}));
	}, [setIsInitialized, setIsAuth, setUserData]);

	if (!isInitialized) {
		return <></>;
	}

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
					<Route
						path={'/profile'}
						element={
							<div className={style.profilePage}>
								<ProfileContainer />
							</div>
						}
					/>
					<Route
						path={'/profile/settings'}
						element={
							<div className={style.profilePage}>
								<ProfileSettingsContainer />
							</div>
						}
					/>
					<Route path={'/404'} element={<PageNotFound />} />
					<Route path={'*'} element={<Navigate to={'/404'} />} />
				</Routes>
			</BrowserRouter>
		</div>
	);
};

export default AppContainer;
