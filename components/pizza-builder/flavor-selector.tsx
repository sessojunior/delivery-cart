import { findPizzaFlavorById, getPizzaIngredientName, pizzaExtraIngredients, pizzaFlavors, type PizzaSize, type SelectedFlavor } from '../../lib/delivery-domain'

export interface FlavorSelectorProps {
	selectedSize: PizzaSize
	selectFlavorQty: number
	selectedFlavors: Array<SelectedFlavor | undefined>
	onFlavorQtyChange(flavorQty: number): void
	onFlavorChange(index: number, flavorId: string): void
	onFlavorIngredientChange(flavorIndex: number, ingredientId: string): void
	onFlavorExtraChange(flavorIndex: number, extraId: string): void
}

const formatMoney = (value: number) => `R$ ${value.toFixed(2)}`

export default function FlavorSelector({
	selectedSize,
	selectFlavorQty,
	selectedFlavors,
	onFlavorQtyChange,
	onFlavorChange,
	onFlavorIngredientChange,
	onFlavorExtraChange,
}: FlavorSelectorProps) {
	return (
		<>
			<h3 className='mb-4 mt-6 text-xl font-semibold'>Escolha a quantidade de sabores</h3>
			<select onChange={(event) => onFlavorQtyChange(Number(event.target.value))} value={selectFlavorQty} className='w-full rounded border border-gray-300 p-2'>
				{Array.from({ length: selectedSize.maxQtyFlavors }, (_, index) => index + 1).map((qty) => (
					<option key={qty} value={qty}>
						{qty} sabor{qty > 1 ? 'es' : ''}
					</option>
				))}
			</select>

			{Array.from({ length: selectFlavorQty }, (_, index) => {
				const selectedFlavor = selectedFlavors[index]
				const selectedFlavorMeta = selectedFlavor ? findPizzaFlavorById(selectedFlavor.id) : undefined

				return (
					<div key={index}>
						<h3 className='mb-4 mt-6 text-xl font-semibold'>Escolha o {index + 1}º sabor</h3>
						<select onChange={(event) => onFlavorChange(index, event.target.value)} value={selectedFlavor?.id || ''} className='w-full rounded border border-gray-300 p-2'>
							<option value=''>Selecione um sabor</option>
							{pizzaFlavors
								.filter((flavor) => flavor.available)
								.map((flavor) => (
									<option key={flavor.id} value={flavor.id}>
										{flavor.name} – {formatMoney(flavor.prices[selectedSize.id])}
									</option>
								))}
						</select>

						{selectedFlavor && selectedFlavorMeta && (
							<>
								<h4 className='mb-4 mt-6 text-md font-semibold'>
									Ingredientes do {index + 1}º sabor: <span className='font-normal'>{selectedFlavor.name}</span>
								</h4>
								<div>
									{selectedFlavorMeta.ingredients.map((ingredientId) => (
										<div key={ingredientId} className='mb-2'>
											<input type='checkbox' checked={selectedFlavor.ingredients.includes(ingredientId)} onChange={() => onFlavorIngredientChange(index, ingredientId)} className='mr-1' />
											<label className='text-md'>{getPizzaIngredientName(ingredientId)}</label>
										</div>
									))}
								</div>

								<h4 className='mb-4 mt-6 text-md font-semibold'>Ingredientes extras:</h4>
								<div>
									{pizzaExtraIngredients.map((extra) => (
										<div key={extra.id} className='mb-2'>
											<input type='checkbox' checked={!!selectedFlavor.extraIngredients.find((ingredient) => ingredient.id === extra.id)} onChange={() => onFlavorExtraChange(index, extra.id)} disabled={!extra.available} className='mr-1' />
											<label className='text-md'>
												{extra.name} {extra.price > 0 && <span className='text-red-500'>(+{formatMoney(extra.price / selectFlavorQty)})</span>}
												{!extra.available && <span className='text-gray-400'> (indisponível)</span>}
											</label>
										</div>
									))}
								</div>
							</>
						)}
					</div>
				)
			})}
		</>
	)
}
