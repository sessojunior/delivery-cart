import { findPizzaFlavorById, getPizzaExtraIngredientName, getPizzaIngredientName, type CartItem } from '../../lib/delivery-domain'

export type PizzaCartItem = Extract<CartItem, { type: 'pizza' }>

export interface CartPizzaItemProps {
	item: PizzaCartItem
	onRemoveCartItem(itemId: number): void
}

const formatMoney = (value: number) => `R$ ${value.toFixed(2)}`

export default function CartPizzaItem({ item, onRemoveCartItem }: CartPizzaItemProps) {
	return (
		<div className='mb-6 border-b pb-4'>
			<h4 className='text-md font-medium'>
				Pizza {item.data.size.name} – {item.data.size.description}
			</h4>
			<button onClick={() => onRemoveCartItem(item.id)} className='mt-2 mb-2 rounded bg-red-500 px-2 text-white transition hover:bg-red-600'>
				Remover
			</button>

			<p>
				Massa: {item.data.dough.name} {item.data.dough.price > 0 && <span className='text-red-500'>(+{formatMoney(item.data.dough.price)})</span>}
			</p>
			<p>
				Borda: {item.data.crust.name} {item.data.crust.price > 0 && <span className='text-red-500'>(+{formatMoney(item.data.crust.price)})</span>}
			</p>

			<p>Sabores: ({item.data.qtyFlavors})</p>
			<ul className='mb-2 ml-4'>
				{item.data.flavors.map((flavor, index) => {
					const originalFlavor = findPizzaFlavorById(flavor.id)
					const originalIngredients = originalFlavor ? [...originalFlavor.ingredients] : []
					const removedIngredients = originalIngredients
						.filter((ingredientId) => !flavor.ingredients.includes(ingredientId))
						.map((ingredientId) => getPizzaIngredientName(ingredientId))
						.filter(Boolean)
						.join(', ')

					return (
						<li key={index} className='mb-2'>
							<p className='font-medium'>
								{flavor.name} ({formatMoney(flavor.price)})
							</p>
							<p className='text-xs'>Ingredientes originais: {originalIngredients.map((ingredientId) => getPizzaIngredientName(ingredientId)).join(', ') || '—'}</p>
							{removedIngredients && <p className='text-xs'>Retirar: {removedIngredients}</p>}
							{flavor.extraIngredients.length > 0 && (
								<p className='text-xs'>
									Extras:{' '}
									{flavor.extraIngredients.map((extra) => `${getPizzaExtraIngredientName(extra.id)} (${formatMoney(extra.price)})`).join(', ')}
								</p>
							)}
						</li>
					)
				})}
			</ul>

			<p>
				Preço da pizza:{' '}
				<span className='font-medium text-red-500'>
					{formatMoney(item.price)}
					{item.data.qtyFlavors > 1 && '*'}
				</span>
			</p>
			{item.data.observations && <p>Observação: {item.data.observations}</p>}
			{item.data.qtyFlavors > 1 && <p className='text-xs text-red-500'>* Quando há mais de um sabor, o valor base é do sabor mais caro. Os extras são divididos igualmente pelos sabores.</p>}
		</div>
	)
}
