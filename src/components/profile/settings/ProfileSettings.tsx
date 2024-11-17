import React, { useCallback, useMemo, useState } from 'react';
import HeaderContainer from '../../header/HeaderContainer';
import style from './ProfileSettings.module.scss';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import changeDataFormSchema from '../../formvalidation/ChangeDataFormSchema';
import Modal from '../../assets/modal/Modal';
import PasswordChangeContainer from './PasswordChangeContainer';
import LogoutContainer from '../logout/LogoutContainer';

type PropsType = {
	registerDate: string | null;
	email: string | null;
} & FormValues;

type FormValues = {
	firstName: string | null;
	lastName: string | null;
	birthdate: string | null;
};

const ProfileSettings: React.FC<PropsType> = ({
	registerDate,
	email,
	firstName,
	lastName,
	birthdate,
}) => {
	const [logoutModalActive, setLogoutModalActive] = useState(false);
	const [passwordChangeModalActive, setPasswordChangeModalActive] = useState(false);

	const onLogoutModalClick = (): void => {
		setLogoutModalActive(true);
	};

	const onPasswordChangeModalClick = () => {
		setPasswordChangeModalActive(true);
	};

	const onCancelClick = () => {
		setLogoutModalActive(false);
	};

	return (
		<div className={style.wrapper}>
			<header>
				<HeaderContainer />
			</header>

			<div className={style.header}>Настройки профиля</div>

			<div className={style.content}>
				<div className={style.formWrapper}>
					<div
						className={style.registrationDate}
					>{`Дата регистрации: ${registerDate}`}</div>
					<div className={style.email}>
						<span className={style.emailSpan}>E-mail: </span>
						<span>{email}</span>
					</div>
					<div className={style.form}>
						<DataForm firstName={firstName} lastName={lastName} birthdate={birthdate} />
					</div>

					<div className={style.formFooter}>
						<button
							className={style.passwordChangeButton}
							onClick={onPasswordChangeModalClick}
						>
							Изменить пароль
						</button>
						<button className={style.logoutButton} onClick={onLogoutModalClick}>
							Выйти из аккаунта
						</button>
					</div>

					<footer />

					<Modal active={logoutModalActive} setActive={setLogoutModalActive}>
						<LogoutContainer onCancelClick={onCancelClick} />
					</Modal>

					<Modal
						active={passwordChangeModalActive}
						setActive={setPasswordChangeModalActive}
					>
						<PasswordChangeContainer />
					</Modal>
				</div>
			</div>
		</div>
	);
};

const DataForm: React.FC<FormValues> = ({ firstName, lastName, birthdate }) => {
	const initialValues = useMemo(
		() => ({
			firstName: firstName,
			lastName: lastName,
			birthdate: birthdate,
		}),
		[birthdate, firstName, lastName],
	);

	const renderInput = useCallback(
		(name: keyof FormValues, type: string, placeholder: string, blockName: string) => {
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
			validationSchema={toFormikValidationSchema(changeDataFormSchema)}
		>
			{() => (
				<Form>
					<div className={style.dataBlock}>
						{renderInput('firstName', 'text', '', 'Имя')}
						{renderInput('birthdate', 'date', 'дд.мм.гггг', 'Дата рождения')}
						{renderInput('lastName', 'text', '', 'Фамилия')}
					</div>

					<div className={style.submitButton}>
						<button type="submit">Сохранить</button>
					</div>
				</Form>
			)}
		</Formik>
	);
};

export default ProfileSettings;
