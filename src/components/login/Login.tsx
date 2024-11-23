import React, { useCallback, useState } from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { NavLink } from 'react-router-dom';
import style from './login.module.scss';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import loginSchema from '../formvalidation/LoginFormSchema';
import Logo from '../assets/header/Logo';
import { z } from 'zod';

type FormValues = z.infer<typeof loginSchema>;

type LoginFormPropsType = {
	loginUser: (email: string, password: string) => Promise<void>;
	registerRedirectLink: string;
	onSuccessLogin: () => void;
};

type LoginPropsType = LoginFormPropsType;

const Login: React.FC<LoginPropsType> = ({ loginUser, registerRedirectLink, onSuccessLogin }) => {
	return (
		<div className={style.wrapper}>
			<Logo />
			<h2>Вход</h2>
			<LoginForm
				loginUser={loginUser}
				registerRedirectLink={registerRedirectLink}
				onSuccessLogin={onSuccessLogin}
			/>
		</div>
	);
};
const LoginForm: React.FC<LoginFormPropsType> = ({
	loginUser,
	registerRedirectLink,
	onSuccessLogin,
}) => {
	const [isFetching, setIsFetching] = useState(false);
	const [errorMsg, setErrorMsg] = useState<string | null>(null);

	const renderInput = useCallback((name: keyof FormValues, type: string, placeholder: string) => {
		return (
			<div className={style.inputBox}>
				<div>
					<ErrorMessage name={name} component="div" className={style.error} />
				</div>
				<div>
					<Field
						name={name}
						type={type}
						placeholder={placeholder}
						className={style.input}
					/>
				</div>
			</div>
		);
	}, []);

	return (
		<Formik
			initialValues={{ email: '', password: '' }}
			onSubmit={async (values, actions) => {
				actions.resetForm({
					values: {
						email: values.email,
						password: '',
					},
				});
				setIsFetching(true);
				try {
					await loginUser(values.email, values.password);
					setErrorMsg(null);
					onSuccessLogin();
				} catch (err) {
					const error = err as Error;
					setErrorMsg(error.message);
				}

				setIsFetching(false);
			}}
			validationSchema={toFormikValidationSchema(loginSchema)}
		>
			{() => (
				<Form>
					{renderInput('email', 'email', 'E-mail')}
					{renderInput('password', 'password', 'Пароль')}

					<div className={style.serverMsg}>
						{!errorMsg ? <></> : <div>{`*${errorMsg}`}</div>}
					</div>

					<div>
						<button type={'submit'} disabled={isFetching} className={style.loginBtn}>
							Войти
						</button>
					</div>

					<div>
						<NavLink to={registerRedirectLink}>
							<button className={style.registerBtn}>Зарегистрироваться</button>
						</NavLink>
					</div>

					<footer></footer>
				</Form>
			)}
		</Formik>
	);
};

export default Login;
