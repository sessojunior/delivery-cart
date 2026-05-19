import { type CartItem } from '../../lib/delivery-domain'

import CartPizzaItem, { type PizzaCartItem } from './cart-pizza-item'
import CartProductItem, { type ProductCartItem } from './cart-product-item'

export interface CartProps {
	cart: CartItem[]
	totalCartPrice: number
	onRemoveCartItem(itemId: number): void
	onIncreaseCartItemQty(itemId: number): void
	onDecreaseCartItemQty(itemId: number): void
}

function isPizzaCartItem(item: CartItem): item is PizzaCartItem {
	return item.type === 'pizza'
}

function isProductCartItem(item: CartItem): item is ProductCartItem {
	return item.type === 'product'
}

const formatMoney = (value: number) => `R$ ${value.toFixed(2)}`

export default function Cart({ cart, totalCartPrice, onRemoveCartItem, onIncreaseCartItemQty, onDecreaseCartItemQty }: CartProps) {
	return (
		<div>
			<h2 className='mb-4 text-2xl font-bold'>Carrinho de compras</h2>

			{cart.length > 0 ? (
				<div>
					<h3 className='mb-4 mt-6 text-xl font-semibold'>Pizzas:</h3>
					{cart.filter(isPizzaCartItem).length === 0 ? (
						<p>Nenhuma pizza no carrinho</p>
					) : (
						cart.filter(isPizzaCartItem).map((item) => <CartPizzaItem key={item.id} item={item} onRemoveCartItem={onRemoveCartItem} />)
					)}

					<h3 className='mb-4 mt-6 text-xl font-semibold'>Demais produtos:</h3>
					{cart.filter(isProductCartItem).map((item) => (
						<CartProductItem key={item.id} item={item} onRemoveCartItem={onRemoveCartItem} onIncreaseCartItemQty={onIncreaseCartItemQty} onDecreaseCartItemQty={onDecreaseCartItemQty} />
					))}

					<h3 className='mb-4 mt-6 text-xl font-semibold'>Total a pagar: {formatMoney(totalCartPrice)}</h3>
				</div>
			) : (
				<p>O carrinho de compras está vazio.</p>
			)}
		</div>
	)
}
