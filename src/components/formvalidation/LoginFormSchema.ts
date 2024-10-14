import { z } from 'zod';

const MAX_EMAIL_LENGTH = 128,
	MIN_PASSWORD_LENGTH = 8,
	MAX_PASSWORD_LENGTH = 64,
	schema = z.object({
		email: z
			.string({ required_error: '*Заполните поле' })
			.email('*Неправильный E-mail')
			.max(MAX_EMAIL_LENGTH, '*Слишком длинное поле'),
		password: z
			.string({ required_error: '*Заполните поле' })
			.regex(/^[a-zA-Z0-9^_=!#$%&()*+-.:'/?@\\"`~<>;{},[\]|]*$/, '*Недопустимый символ')
			.regex(/[A-Z]/, '*Отсутствует большая буква')
			.regex(/[0-9]/, '*Отсутствует цифра')
			.min(MIN_PASSWORD_LENGTH, '*Слишком короткое поле')
			.max(MAX_PASSWORD_LENGTH, '*Слишком длинное поле'),
	});

export default schema;
