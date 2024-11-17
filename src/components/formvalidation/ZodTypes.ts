import { z } from 'zod';
export const MIN_NAME_LENGTH = 2;
export const MAX_NAME_LENGTH = 30;
export const namesRegexp = new RegExp('^[A-Za-zА-Яа-яёЁ-]+$');
export const MAX_EMAIL_LENGTH = 128;
export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 64;

export const firstNameZod = z
	.string({ required_error: '*Заполните поле' })
	.regex(namesRegexp, '*Используйте только латиницу, кириллицу или тире')
	.min(MIN_NAME_LENGTH, '*Слишком короткое имя')
	.max(MAX_NAME_LENGTH, '*Слишком длинное имя');

export const lastNameZod = z
	.string({ required_error: '*Заполните поле' })
	.regex(namesRegexp, '*Используйте только латиницу, кириллицу или тире')
	.min(MIN_NAME_LENGTH, '*Слишком короткая фамилия')
	.max(MAX_NAME_LENGTH, '*Слишком длинная фамилия');

export const birthdateZod = z
	.string({ required_error: '*Заполните поле' })
	.date()
	.refine((value) => new Date() > new Date(value), {
		message: '*О, вы из будущего?',
	});

export const passwordZod = z
	.string({ required_error: '*Заполните поле' })
	.regex(/^[a-zA-Z0-9^_=!#$%&()*+-.:'/?@\\"`~<>;{},[\]|]*$/, '*Недопустимый символ')
	.regex(/[A-Z]/, '*Отсутствует большая буква')
	.regex(/[0-9]/, '*Отсутствует цифра')
	.min(MIN_PASSWORD_LENGTH, '*Слишком короткий пароль')
	.max(MAX_PASSWORD_LENGTH, '*Слишком длинный пароль');

export const emailZod = z
	.string({ required_error: '*Заполните поле' })
	.email('*Неправильный E-mail')
	.max(MAX_EMAIL_LENGTH, '*Слишком длинный E-mail');
