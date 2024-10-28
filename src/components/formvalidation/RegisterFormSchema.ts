import { z } from 'zod';
import loginSchema from './LoginFormSchema';

const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 30;
const namesRegexp = new RegExp('^[A-Za-zА-Яа-яёЁ-]+$');

const registerSchema = loginSchema
	.extend({
		firstName: z
			.string({ required_error: '*Заполните поле' })
			.regex(namesRegexp, 'Используйте только латиницу, кириллицу или тире')
			.min(MIN_NAME_LENGTH, '*Слишком короткое имя')
			.max(MAX_NAME_LENGTH, '*Слишком длинное имя'),
		lastName: z
			.string({ required_error: '*Заполните поле' })
			.regex(namesRegexp, 'Используйте только латиницу, кириллицу или тире')
			.min(MIN_NAME_LENGTH, '*Слишком короткая фамилия')
			.max(MAX_NAME_LENGTH, '*Слишком длинная фамилия'),
		birthdate: z
			.string({ required_error: '*Заполните поле' })
			.date()
			.refine((value) => new Date() > new Date(value), {
				message: '*О, вы из будущего?',
			}),
		passwordConfirmation: z.string({ required_error: '*Заполните поле' }),
		acceptTOS: z.boolean().refine((value) => value, {
			message: '*Необходимо согласие',
		}),
	})
	.superRefine((values, ctx) => {
		if (values.password !== values.passwordConfirmation) {
			ctx.addIssue({
				code: 'custom',
				message: 'Пароли не совпадают',
				path: ['passwordConfirmation'],
			});
		}
	});

export default registerSchema;
