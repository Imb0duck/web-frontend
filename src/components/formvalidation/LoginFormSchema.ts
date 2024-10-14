import { z } from 'zod';

const MAX_EMAIL_LENGTH = 128,
	MIN_PASSWORD_LENGTH = 8,
	schema = z.object({
		email: z
			.string({ required_error: '*Заполните поле' })
			.email('*Неправильный E-mail')
			.max(MAX_EMAIL_LENGTH, '*Слишком длинное поле'),
		password: z
			.string({ required_error: '*Заполните поле' })
			.regex(/^[a-zA-Z0-9^_=!#$%&()*+-.:'/?@\\"]*$/, '*Недопустимый символ')
			.min(MIN_PASSWORD_LENGTH, '*Слишком короткое поле')
			.regex(/[A-Z]/, '*Отсутствует большая буква')
			.regex(/[0-9]/, '*Отсутствует цифра'),
	});

export default schema;
