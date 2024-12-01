import React, { MutableRefObject, useMemo, useRef, useState } from 'react';
import style from './StoreCreation.module.scss';
import Logo from '../../assets/header/Logo';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { ErrorMessage, Field, Form, Formik, FormikProps } from 'formik';
import { z } from 'zod';
import storeCreationSchema from '../../formvalidation/StoreCreationFormSchema';
import storeCreationFormSchema, {
	Networks,
	NetworksEnum,
	tgSchema,
	vkSchema,
} from '../../formvalidation/StoreCreationFormSchema';
import { Upload } from '../../assets/upload/Upload';
import { getNoun } from '../../../utils/utils';
import { Tip } from '../../assets/tip/Tip';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export type StoreCreationFormValues = z.infer<typeof storeCreationSchema>;

type TgFormValues = z.infer<typeof tgSchema>;
type VkFormValues = z.infer<typeof vkSchema>;

type StoreCreationPropsType = {
	creationStoreId: string | null;
	setLogo: (logo: File) => Promise<unknown>;
	createStore: (
		title: string,
		description: string,
	) => Promise<{ creationStoreId: string | null; error: string | null }>;
	createTgChannelActivity: (storeId: string, data: TgFormValues) => Promise<string | null>;
	createVkGroupActivity: (storeId: string, data: VkFormValues) => Promise<string | null>;
	onCancel: () => void;
};

const StoreCreation: React.FC<StoreCreationPropsType> = ({
	creationStoreId,
	setLogo,
	createStore,
	createTgChannelActivity,
	createVkGroupActivity,
	onCancel,
}) => {
	return (
		<div className={style.wrapper}>
			<Logo />
			<h2>Создание магазина</h2>
			<StoreCreationFrom
				creationStoreId={creationStoreId}
				setLogo={setLogo}
				createStore={createStore}
				createTgChannelActivity={createTgChannelActivity}
				createVkGroupActivity={createVkGroupActivity}
				onCancel={onCancel}
			/>
		</div>
	);
};

const StoreCreationFrom: React.FC<StoreCreationPropsType> = ({
	creationStoreId,
	setLogo,
	createStore,
	createTgChannelActivity,
	createVkGroupActivity,
	onCancel,
}) => {
	const [isFetching, setIsFetching] = useState(false);
	const navigator = useNavigate();

	const formikRef: MutableRefObject<FormikProps<StoreCreationFormValues> | null> =
		useRef<FormikProps<StoreCreationFormValues> | null>(null);

	const tgDefaultValues = useMemo(
		() => ({
			network: Networks.tg,
			tgChatId: -1,
			commentTimeWait: 1,
			perCommentPoints: 0.1,
			boostTimeWait: 1,
			perBoostPoints: 0.1,
		}),
		[],
	);

	const vkDefaultValues = useMemo(
		() => ({
			network: Networks.vk,
			vkToken: '',
			commentTimeWait: 1,
			perCommentPoints: 0.1,
			likeTimeWait: 1,
			perLikePoints: 0.1,
		}),
		[],
	);

	const defaultValues = useMemo(
		() => ({
			title: '',
			description: '',
			networks: [] as Networks[],
			tg: tgDefaultValues,
			vk: vkDefaultValues,
		}),
		[tgDefaultValues, vkDefaultValues],
	);

	const renderTextInput = (name: keyof StoreCreationFormValues, placeholder: string) => {
		return (
			<div className={style.inputBox}>
				<ErrorMessage name={name} component="div" className={style.error} />
				<Field name={name} type="text" placeholder={placeholder} className={style.input} />
			</div>
		);
	};

	const renderTextAreaInput = (name: keyof StoreCreationFormValues, placeholder: string) => {
		return (
			<div className={style.inputTextAreaBox}>
				<ErrorMessage name={name} component="div" className={style.error} />
				<Field
					name={name}
					as="textarea"
					placeholder={placeholder}
					className={style.input}
				/>
			</div>
		);
	};

	const handleNetworkChange = async (network: z.infer<typeof NetworksEnum>) => {
		const f = formikRef.current;
		if (!f) {
			throw new Error('Formik ref is not defined');
		}
		const values = formikRef.current?.values;
		const prev = values?.networks.includes(network);
		if (prev) {
			await f.setFieldValue(
				'networks',
				values?.networks.filter((n) => n !== network),
			);
		} else {
			await f.setFieldValue('networks', values?.networks.concat(network));
		}
		await f.setFieldValue(network, network === Networks.tg ? tgDefaultValues : vkDefaultValues);
	};

	return (
		<Formik
			// eslint-disable-next-line @typescript-eslint/ban-ts-comment
			// @ts-ignore
			innerRef={(f) => (formikRef.current = f)}
			initialValues={defaultValues}
			onSubmit={async (values) => {
				setIsFetching(true);
				let error: string | null = null;
				if (!creationStoreId) {
					const data = await createStore(values.title, values.description);
					creationStoreId = data.creationStoreId;
					error = data.error;
				}
				if (creationStoreId) {
					if (values.networks.includes(Networks.tg) && !error) {
						error = await createTgChannelActivity(creationStoreId, values.tg);
						error = error ? 'Tg: ' + error : null;
					}
					if (values.networks.includes(Networks.vk) && !error) {
						error = await createVkGroupActivity(creationStoreId, values.vk);
						error = error ? 'ВК: ' + error : null;
					}
				}
				if (error) {
					toast.error(error);
					setIsFetching(false);
				} else {
					navigator(`/stores/${creationStoreId}/short`);
				}
			}}
			validationSchema={toFormikValidationSchema(storeCreationFormSchema)}
		>
			{() => (
				<Form>
					<div className={style.columns}>
						<div>
							{renderTextInput('title', 'Название')}
							{renderTextAreaInput('description', 'Описание')}

							<h3>Логотип</h3>
							<Upload
								onUpload={setLogo}
								placeholder="Загрузить логотип"
								maxSizeMB={10}
							/>
						</div>

						<div>
							<div style={{ display: 'flex' }}>
								<h3 style={{ margin: '0 0 2% 6%' }}>Социальные сети</h3>
								<ErrorMessage
									name="networks"
									component="span"
									className={style.error}
								/>
							</div>
							<div className={style.checkboxBox}>
								<label className={style.checkbox}>
									<Field
										name="networks"
										component={() => (
											<input
												type="checkbox"
												checked={formikRef.current?.values.networks.includes(
													Networks.tg,
												)}
												onChange={() => handleNetworkChange(Networks.tg)}
											/>
										)}
									/>
									<h3>Telegram</h3>
								</label>
							</div>
							{formikRef.current?.values.networks.find(
								(network) => network === Networks.tg,
							) && <TgForm formikRef={formikRef} />}
							<div className={style.checkboxBox}>
								<label className={style.checkbox}>
									<Field
										name="networks"
										component={() => (
											<input
												type="checkbox"
												checked={formikRef.current?.values.networks.includes(
													Networks.vk,
												)}
												onChange={() => handleNetworkChange(Networks.vk)}
											/>
										)}
									/>
									<h3>Вконтакте</h3>
								</label>
							</div>
							{formikRef.current?.values.networks.find(
								(network) => network === Networks.vk,
							) && <VkForm formikRef={formikRef} />}
						</div>
					</div>

					<footer>
						<button type={'submit'} disabled={isFetching} className={style.createBtn}>
							Создать магазин
						</button>

						<button type={'button'} className={style.cancelBtn} onClick={onCancel}>
							Отмена
						</button>
					</footer>
				</Form>
			)}
		</Formik>
	);
};

type NetworksPropsType = {
	formikRef: MutableRefObject<FormikProps<StoreCreationFormValues> | null>;
};

const TgForm: React.FC<NetworksPropsType> = ({ formikRef }) => {
	const renderTextInput = (name: keyof TgFormValues, placeholder: string) => {
		return (
			<div className={style.inputBox}>
				<ErrorMessage name={`tg.${name}`} component="div" className={style.error} />
				<Field
					name={`tg.${name}`}
					type="text"
					placeholder={placeholder}
					className={style.input}
				/>
			</div>
		);
	};

	const renderNumericInput = (
		name: keyof TgFormValues,
		label: string,
		metrics: string | { one: string; few: string; others: string },
	) => {
		return (
			<div className={style.smallInputBox}>
				<ErrorMessage name={`tg.${name}`} component="div" className={style.error} />
				<label>
					<span>{label}</span>
					<Field name={`tg.${name}`} type="text" className={style.input} />
					{typeof metrics === 'string'
						? metrics
						: (() => {
							const item = formikRef.current?.values.tg;
							if (!item) {
								return;
							}
							return getNoun(
									item[name] as number,
									metrics.one,
									metrics.few,
									metrics.others,
							);
						})()}
				</label>
			</div>
		);
	};

	return (
		<div className={style.subform}>
			<div className={style.inputWithTip}>
				{renderTextInput('tgChatId', 'ID чата')}
				<Tip>
					<a
						target="_blank"
						href="https://docs.leadconverter.su/faq/populyarnye-voprosy/telegram/kak-uznat-id-telegram-gruppy-chata"
					>
						Инструкция
					</a>
				</Tip>
			</div>
			{renderNumericInput('perCommentPoints', 'Стоимость комментария:', 'FanfCoin')}
			{renderNumericInput('commentTimeWait', 'Время ожидания комментария:', {
				one: 'час',
				few: 'часа',
				others: 'часов',
			})}
			{renderNumericInput('perBoostPoints', 'Стоимость буста:', 'FanfCoin')}
			{renderNumericInput('boostTimeWait', 'Время ожидания буста:', {
				one: 'час',
				few: 'часа',
				others: 'часов',
			})}
		</div>
	);
};

const VkForm: React.FC<NetworksPropsType> = ({ formikRef }) => {
	const renderTextInput = (name: keyof VkFormValues, placeholder: string) => {
		return (
			<div className={style.inputBox}>
				<ErrorMessage name={`vk.${name}`} component="div" className={style.error} />
				<Field
					name={`vk.${name}`}
					type="text"
					placeholder={placeholder}
					className={style.input}
				/>
			</div>
		);
	};

	const renderNumericInput = (
		name: keyof VkFormValues,
		label: string,
		metrics: string | { one: string; few: string; others: string },
	) => {
		return (
			<div className={style.smallInputBox}>
				<ErrorMessage name={`vk.${name}`} component="div" className={style.error} />
				<label>
					<span>{label}</span>
					<Field name={`vk.${name}`} type="text" className={style.input} />
					{typeof metrics === 'string'
						? metrics
						: (() => {
							const item = formikRef.current?.values.vk;
							if (!item) {
								return;
							}
							return getNoun(
									item[name] as number,
									metrics.one,
									metrics.few,
									metrics.others,
							);
						})()}
				</label>
			</div>
		);
	};

	return (
		<div className={style.subform}>
			<div className={style.inputWithTip}>
				{renderTextInput('vkToken', 'Токен')}
				<Tip>
					Откройте раздел «Управление сообществом» («Управление страницей», если у Вас
					публичная страница), выберите вкладку «Работа с API» и нажмите «Создать ключ
					доступа».
				</Tip>
			</div>
			{renderNumericInput('perLikePoints', 'Стоимость лайка:', 'FanfCoin')}
			{renderNumericInput('likeTimeWait', 'Время ожидания лайка:', {
				one: 'час',
				few: 'часа',
				others: 'часов',
			})}
			{renderNumericInput('perCommentPoints', 'Стоимость комментария:', 'FanfCoin')}
			{renderNumericInput('commentTimeWait', 'Время ожидания комментария:', {
				one: 'час',
				few: 'часа',
				others: 'часов',
			})}
		</div>
	);
};

export default StoreCreation;
