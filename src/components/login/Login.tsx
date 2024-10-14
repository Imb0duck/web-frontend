import React, { MutableRefObject, useEffect, useRef } from 'react';
import { Formik, Form, Field, ErrorMessage, FormikProps } from 'formik';
import { Navigate, NavLink } from 'react-router-dom';
import style from './login.module.scss';
import { formikValidateOnMountFunc } from '../../utils/FormikUtils';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import schema from '../formvalidation/LoginFormSchema';

type FormValues = {
	email: string;
	password: string;
};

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
		return <Navigate to={'/main'} />;
	}

	return (
		<div className={style.wrapper}>
			<div className={style.nameBlock}>
				<h1>FANFARE</h1>
			</div>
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
		useEffect(() => {
			formikValidateOnMountFunc<FormValues>(formikRef);
		}, []);

		return (
			<Formik
				innerRef={(f) => (formikRef.current = f)}
				initialValues={{ email: '', password: '' }}
				initialTouched={{ email: true, password: true }}
				onSubmit={async (values, actions) => {
					actions.resetForm({
						values: {
							email: values.email,
							password: '',
						},
					});
					await onLoginClick(values.email, values.password);
				}}
				validationSchema={toFormikValidationSchema(schema)}
			>
				{() => (
					<Form>
						<div className={style.inputBox}>
							<div>
								<ErrorMessage
									name="email"
									component="div"
									className={style.error}
								/>
							</div>
							<div>
								<Field
									name={'email'}
									type={'email'}
									placeholder={'E-mail'}
									className={style.input}
								/>
							</div>
						</div>

						<div className={style.inputBox}>
							<div>
								<ErrorMessage
									name="password"
									component="div"
									className={style.error}
								/>
							</div>
							<div>
								<Field
									name={'password'}
									type={'password'}
									placeholder={'Пароль'}
									className={style.input}
								/>
							</div>
						</div>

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
