import { drinks, type Drink } from '../../lib/delivery-domain'

export interface DrinksSectionProps {
	onAddDrink(drink: Drink): void
}

const formatMoney = (value: number) => `R$ ${value.toFixed(2)}`

export default function DrinksSection({ onAddDrink }: DrinksSectionProps) {
	return (
		<div className='pt-8'>
			<h2 className='mb-4 text-2xl font-bold'>Bebidas</h2>

			<h3 className='mb-4 mt-6 text-xl font-semibold'>Escolha uma bebida</h3>
			{drinks.map((drink) => (
				<div key={drink.id} className='mb-2 flex items-center justify-between'>
					<div>
						{drink.name} – {formatMoney(drink.price)} {drink.stock <= 0 && <span className='text-gray-400'>(Esgotado)</span>}
					</div>
					<button onClick={() => onAddDrink(drink)} disabled={drink.stock <= 0} className={`rounded p-2 text-white transition ${drink.stock > 0 ? 'bg-blue-500 hover:bg-blue-600' : 'cursor-not-allowed bg-gray-300'}`}>
						Adicionar ao carrinho
					</button>
				</div>
			))}
		</div>
	)
}
