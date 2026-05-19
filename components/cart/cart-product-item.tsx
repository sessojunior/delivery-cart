import { type CartItem } from '../../lib/delivery-domain'

export type ProductCartItem = Extract<CartItem, { type: 'product' }>

export interface CartProductItemProps {
	item: ProductCartItem
	onRemoveCartItem(itemId: number): void
	onIncreaseCartItemQty(itemId: number): void
	onDecreaseCartItemQty(itemId: number): void
}

const formatMoney = (value: number) => `R$ ${value.toFixed(2)}`

export default function CartProductItem({ item, onRemoveCartItem, onIncreaseCartItemQty, onDecreaseCartItemQty }: CartProductItemProps) {
	return (
		<div className='mb-4 border-b pb-4'>
			<h4 className='text-md font-medium'>{item.data.name}</h4>
			<p className='flex items-center gap-2'>
				Quantidade:
				<button onClick={() => onDecreaseCartItemQty(item.id)} className='rounded bg-blue-500 px-2 text-white transition hover:bg-blue-600'>
					−
				</button>
				<span>{item.qty}</span>
				<button onClick={() => onIncreaseCartItemQty(item.id)} className='rounded bg-blue-500 px-2 text-white transition hover:bg-blue-600'>
					+
				</button>
				<button onClick={() => onRemoveCartItem(item.id)} className='rounded bg-red-500 px-2 text-white transition hover:bg-red-600'>
					Remover
				</button>
			</p>
			<p>Preço unitário: {formatMoney(item.price)}</p>
		</div>
	)
}
