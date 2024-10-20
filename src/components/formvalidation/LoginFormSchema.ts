import { z } from 'zod';

const MAX_EMAIL_LENGTH = 128;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 64;

const loginSchema = z.object({
	email: z
		.string({ required_error: '*Заполните поле' })
		.email('*Неправильный E-mail')
		.max(MAX_EMAIL_LENGTH, '*Слишком длинный E-mail'),
	password: z
		.string({ required_error: '*Заполните поле' })
		.regex(/^[a-zA-Z0-9^_=!#$%&()*+-.:'/?@\\"`~<>;{},[\]|]*$/, '*Недопустимый символ')
		.regex(/[A-Z]/, '*Отсутствует большая буква')
		.regex(/[0-9]/, '*Отсутствует цифра')
		.min(MIN_PASSWORD_LENGTH, '*Слишком короткий пароль')
		.max(MAX_PASSWORD_LENGTH, '*Слишком длинный пароль'),
});

export default loginSchema;
