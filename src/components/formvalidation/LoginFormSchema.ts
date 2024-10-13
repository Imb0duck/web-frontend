import * as Yup from 'yup';

const MAX_EMAIL_LENGTH = 128,
	MIN_PASSWORD_LENGTH = 8,
	LoginFormSchema = Yup.object().shape({
		email: Yup.string()
			.max(MAX_EMAIL_LENGTH, `*Слишком длинное поле`)
			.required('*Заполните поле'),
		password: Yup.string()
			.min(MIN_PASSWORD_LENGTH, `*Слишком короткое поле`)
			.required('*Заполните поле'),
	});

export default LoginFormSchema;
