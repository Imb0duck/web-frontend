import React, { useCallback, useMemo } from 'react';
import style from './PasswordChange.module.scss';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import Logo from '../../assets/header/Logo';
import passwordChangeFormSchema from '../../formvalidation/PasswordChangeFormSchema';

type FormValues = {
	changePassword: (password: string, newPassword: string) => void;
};

const PasswordChange: React.FC<FormValues> = ({ changePassword }) => {
	return (
		<div className={style.wrapper}>
			<div className={style.logo}>
				<Logo />
			</div>
			<div className={style.header}>Редактирование пароля</div>

			<div className={style.form}>
				<PasswordForm changePassword={changePassword} />
				<footer />
			</div>
		</div>
	);
};

const PasswordForm: React.FC<FormValues> = ({ changePassword }) => {
	const initialValues = useMemo(
		() => ({
			password: '',
			newPassword: '',
			passwordConfirmation: '',
		}),
		[],
	);

	const renderInput = useCallback(
		(name: string, type: string, placeholder: string, blockName: string) => {
			return (
				<div className={style.inputBlock}>
					<div className={style.name}>{blockName}</div>
					<div>
						<Field
							name={name}
							type={type}
							placeholder={placeholder}
							className={style.input}
						/>
					</div>
					<div>
						<ErrorMessage name={name} component="div" className={style.error} />
					</div>
				</div>
			);
		},
		[],
	);

	return (
		<Formik
			initialValues={initialValues}
			onSubmit={(values) => {
				console.log(values);
			}}
			validationSchema={toFormikValidationSchema(passwordChangeFormSchema)}
		>
			{() => (
				<Form>
					<div className={style.dataBlock}>
						{renderInput('password', 'password', '', 'Старый пароль')}
						{renderInput('newPassword', 'password', '', 'Новый пароль')}
						{renderInput('passwordConfirmation', 'password', '', 'Повторите пароль')}
					</div>

					<div className={style.submitButton}>
						<button type="submit">Сохранить</button>
					</div>
				</Form>
			)}
		</Formik>
	);
};

export default PasswordChange;
