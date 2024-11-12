import React, { MutableRefObject, useCallback, useRef } from 'react';
import { ErrorMessage, Field, Form, Formik, FormikProps } from 'formik';
import { Navigate, NavLink } from 'react-router-dom';
import style from './login.module.scss';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import loginSchema from '../formvalidation/LoginFormSchema';
import Logo from '../assets/header/Logo';
import { z } from 'zod';

type FormValues = z.infer<typeof loginSchema>;

type LoginFormPropsType = {
	loginUser: (email: string, password: string) => Promise<void>;
	isFetching: boolean;
	errorMsg: string | null;
	isAuthError: boolean;
	registerRedirectLink: string;
};

type LoginPropsType = {
	isAuth: boolean;
} & LoginFormPropsType;

const Login: React.FC<LoginPropsType> = ({
	loginUser,
	isFetching,
	errorMsg,
	isAuthError,
	isAuth,
	registerRedirectLink,
}) => {
	if (isAuth) {
		return <Navigate to={'/profile'} />;
	}

	return (
		<div className={style.wrapper}>
			<Logo />
			<h2>Вход</h2>
			<LoginForm
				loginUser={loginUser}
				isFetching={isFetching}
				isAuthError={isAuthError}
				errorMsg={errorMsg}
				registerRedirectLink={registerRedirectLink}
			/>
		</div>
	);
},
	LoginForm: React.FC<LoginFormPropsType> = ({
		loginUser,
		isFetching,
		isAuthError,
		errorMsg,
		registerRedirectLink,
	}) => {
		const onLoginClick = async (email: string, password: string) => {
			await loginUser(email, password);
		};

		const formikRef: MutableRefObject<FormikProps<FormValues> | null> =
			useRef<FormikProps<FormValues> | null>(null);

		const renderInput = useCallback(
			(name: keyof FormValues, type: string, placeholder: string) => {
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
			},
			[],
		);

		return (
			<Formik
				innerRef={(f) => (formikRef.current = f)}
				initialValues={{ email: '', password: '' }}
				onSubmit={async (values, actions) => {
					actions.resetForm({
						values: {
							email: values.email,
							password: '',
						},
					});
					await onLoginClick(values.email, values.password);
				}}
				validationSchema={toFormikValidationSchema(loginSchema)}
			>
				{() => (
					<Form>
						{renderInput('email', 'email', 'E-mail')}
						{renderInput('password', 'password', 'Пароль')}

						<div className={style.serverMsg}>
							{isAuthError ? <div> {'*' + errorMsg}</div> : <></>}
						</div>

						<div>
							<button
								type={'submit'}
								disabled={isFetching}
								className={style.loginBtn}
							>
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
