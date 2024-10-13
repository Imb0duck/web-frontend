import { FC } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import LoginContainer from './components/login/LoginContainer';
import style from './App.module.scss';

const App: FC = () => {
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
				<Route path={'/register'} element={<div>REGISTRATION</div>} />
				<Route path={'/main'} element={<div>Main page</div>} />
				<Route path={'*'} element={<Navigate to={'/login'} />} />
			</Routes>
		</BrowserRouter>
	);
};

export default App;
