import { pizzaCrustTypes, pizzaDoughTypes, pizzaSizes, type Drink, type PizzaCrustType, type PizzaDoughType, type PizzaSize, type SelectedFlavor } from '../../lib/delivery-domain'

import DrinksSection from './drinks-section'
import FlavorSelector from './flavor-selector'

export interface PizzaBuilderProps {
	selectedSize: PizzaSize
	selectedCrust: PizzaCrustType
	selectedDough: PizzaDoughType
	selectFlavorQty: number
	selectedFlavors: Array<SelectedFlavor | undefined>
	observations: string
	onSizeChange(size: PizzaSize): void
	onCrustChange(crust: PizzaCrustType): void
	onDoughChange(dough: PizzaDoughType): void
	onFlavorQtyChange(flavorQty: number): void
	onFlavorChange(index: number, flavorId: string): void
	onFlavorIngredientChange(flavorIndex: number, ingredientId: string): void
	onFlavorExtraChange(flavorIndex: number, extraId: string): void
	onObservationsChange(obs: string): void
	onAddPizza(): void
	onAddDrink(drink: Drink): void
}

export default function PizzaBuilder({
	selectedSize,
	selectedCrust,
	selectedDough,
	selectFlavorQty,
	selectedFlavors,
	observations,
	onSizeChange,
	onCrustChange,
	onDoughChange,
	onFlavorQtyChange,
	onFlavorChange,
	onFlavorIngredientChange,
	onFlavorExtraChange,
	onObservationsChange,
	onAddPizza,
	onAddDrink,
}: PizzaBuilderProps) {
	return (
		<div>
			<h2 className='mb-4 text-2xl font-bold'>Monte sua pizza</h2>

			<h3 className='mb-4 text-xl font-semibold'>Escolha o tamanho da pizza</h3>
			{pizzaSizes
				.filter((size) => size.available)
				.map((size) => (
					<div key={size.id} className='mb-2'>
						<input type='radio' id={size.id} name='pizza-size' checked={selectedSize.id === size.id} onChange={() => onSizeChange(size)} className='mr-2' />
						<label htmlFor={size.id} className='text-md'>
							{size.name} – {size.description} – {size.size}
						</label>
					</div>
				))}

			<h3 className='mb-4 mt-6 text-xl font-semibold'>Escolha a borda da pizza</h3>
			{pizzaCrustTypes
				.filter((crust) => crust.available)
				.map((crust) => (
					<div key={crust.id} className='mb-2'>
						<input type='radio' id={crust.id} name='pizza-crust' checked={selectedCrust.id === crust.id} onChange={() => onCrustChange(crust)} className='mr-2' />
						<label htmlFor={crust.id} className='text-md'>
							{crust.name} {crust.price > 0 && `(+R$ ${crust.price.toFixed(2)})`}
						</label>
					</div>
				))}

			<h3 className='mb-4 mt-6 text-xl font-semibold'>Escolha a massa da pizza</h3>
			{pizzaDoughTypes
				.filter((dough) => dough.available)
				.map((dough) => (
					<div key={dough.id} className='mb-2'>
						<input type='radio' id={dough.id} name='pizza-dough' checked={selectedDough.id === dough.id} onChange={() => onDoughChange(dough)} className='mr-2' />
						<label htmlFor={dough.id} className='text-md'>
							{dough.name} {dough.price > 0 && `(+R$ ${dough.price.toFixed(2)})`}
						</label>
					</div>
				))}

			<FlavorSelector
				selectedSize={selectedSize}
				selectFlavorQty={selectFlavorQty}
				selectedFlavors={selectedFlavors}
				onFlavorQtyChange={onFlavorQtyChange}
				onFlavorChange={onFlavorChange}
				onFlavorIngredientChange={onFlavorIngredientChange}
				onFlavorExtraChange={onFlavorExtraChange}
			/>

			<h3 className='mb-4 mt-6 text-xl font-semibold'>Observações sobre a pizza:</h3>
			<textarea value={observations} onChange={(event) => onObservationsChange(event.target.value)} placeholder='Observações adicionais' className='w-full rounded-md border p-2' rows={3} />

			<button onClick={onAddPizza} className='mt-6 rounded bg-blue-500 p-2 text-white transition hover:bg-blue-600'>
				Adicionar pizza ao carrinho
			</button>

			<DrinksSection onAddDrink={onAddDrink} />
		</div>
	)
}
