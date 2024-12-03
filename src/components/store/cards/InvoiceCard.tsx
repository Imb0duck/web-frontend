import React from 'react';
import style from './InvoiceCard.module.scss';

type PropsType = {
	invoiceValue?: number;
	vkCommentCost: number;
	vkLikeCost: number;
	tgCommentCost: number;
	tgReactionCost: number;
	tgBoostCost: number;
};

const InvoiceCard: React.FC<PropsType> = ({
	invoiceValue,
	tgReactionCost,
	tgCommentCost,
	vkCommentCost,
	vkLikeCost,
	tgBoostCost,
}) => {
	return (
		<div className={style.wrapper}>
			<div className={style.networkBlock}>
				<div className={style.name}>ВКонтакте</div>
				<div className={style.item}>{`1 комментарий = ${vkCommentCost} FanfCoin's`}</div>
				<div className={style.item}>{`1 лайк = ${vkLikeCost} FanfCoin's`}</div>
			</div>

			<div className={style.networkBlock}>
				<div className={style.name}>Telegram</div>
				<div className={style.item}>{`1 комментарий = ${tgCommentCost} FanfCoin's`}</div>
				<div className={style.item}>{`1 реакция = ${tgReactionCost} FanfCoin's`}</div>
				<div className={style.item}>{`1 буст = ${tgBoostCost} FanfCoin's`}</div>
			</div>
			<div className={style.lineBlock} />

			{invoiceValue ? (
				<div className={style.checkWrapper}>
					<div className={style.text}>Ваш счёт:</div>
					<div className={style.value}>{invoiceValue}</div>
				</div>
			) : (
				<div className={style.subscribeText}>
					Подпишитесь, чтобы отслеживать вашу активность
				</div>
			)}
		</div>
	);
};

export default InvoiceCard;
