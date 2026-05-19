import type { CartItem, CustomerInfo, Drink, Order, PaymentMethod, PizzaCrustType, PizzaDoughType, PizzaSize, SelectedFlavor } from '../lib/delivery-domain'

import Cart from './cart/cart'
import OrderForm from './order-form/order-form'
import PizzaBuilder from './pizza-builder/pizza-builder'

export interface DeliveryPageViewProps {
	selectedSize: PizzaSize
	selectedCrust: PizzaCrustType
	selectedDough: PizzaDoughType
	selectFlavorQty: number
	selectedFlavors: Array<SelectedFlavor | undefined>
	observations: string
	cart: CartItem[]
	customer: CustomerInfo
	paymentMethod: PaymentMethod
	order: Order | null
	totalCartPrice: number
	onSizeChange(size: PizzaSize): void
	onCrustChange(crust: PizzaCrustType): void
	onDoughChange(dough: PizzaDoughType): void
	onFlavorQtyChange(flavorQty: number): void
	onFlavorChange(index: number, flavorId: string): void
	onFlavorIngredientChange(flavorIndex: number, ingredientId: string): void
	onFlavorExtraChange(flavorIndex: number, extraId: string): void
	onObservationsChange(obs: string): void
	onCustomerFieldChange(field: keyof CustomerInfo, value: string): void
	onPaymentMethodChange(paymentMethod: PaymentMethod): void
	onAddPizza(): void
	onAddDrink(drink: Drink): void
	onRemoveCartItem(itemId: number): void
	onIncreaseCartItemQty(itemId: number): void
	onDecreaseCartItemQty(itemId: number): void
	onCheckout(): void
}

export default function DeliveryPageView({
	selectedSize,
	selectedCrust,
	selectedDough,
	selectFlavorQty,
	selectedFlavors,
	observations,
	cart,
	customer,
	paymentMethod,
	order,
	totalCartPrice,
	onSizeChange,
	onCrustChange,
	onDoughChange,
	onFlavorQtyChange,
	onFlavorChange,
	onFlavorIngredientChange,
	onFlavorExtraChange,
	onObservationsChange,
	onCustomerFieldChange,
	onPaymentMethodChange,
	onAddPizza,
	onAddDrink,
	onRemoveCartItem,
	onIncreaseCartItemQty,
	onDecreaseCartItemQty,
	onCheckout,
}: DeliveryPageViewProps) {
	return (
		<>
			<h1 className='mt-8 mb-4 text-center text-4xl font-bold'>Pizzaria</h1>

			<div className='flex flex-col gap-8 justify-between p-8 sm:flex-row'>
				<div className='flex w-full flex-col sm:w-1/3'>
					<PizzaBuilder
						selectedSize={selectedSize}
						selectedCrust={selectedCrust}
						selectedDough={selectedDough}
						selectFlavorQty={selectFlavorQty}
						selectedFlavors={selectedFlavors}
						observations={observations}
						onSizeChange={onSizeChange}
						onCrustChange={onCrustChange}
						onDoughChange={onDoughChange}
						onFlavorQtyChange={onFlavorQtyChange}
						onFlavorChange={onFlavorChange}
						onFlavorIngredientChange={onFlavorIngredientChange}
						onFlavorExtraChange={onFlavorExtraChange}
						onObservationsChange={onObservationsChange}
						onAddPizza={onAddPizza}
						onAddDrink={onAddDrink}
					/>
				</div>

				<div className='w-full sm:w-1/3'>
					<Cart cart={cart} totalCartPrice={totalCartPrice} onRemoveCartItem={onRemoveCartItem} onIncreaseCartItemQty={onIncreaseCartItemQty} onDecreaseCartItemQty={onDecreaseCartItemQty} />
				</div>

				<div className='w-full sm:w-1/3'>
					<OrderForm customer={customer} paymentMethod={paymentMethod} order={order} onCustomerFieldChange={onCustomerFieldChange} onPaymentMethodChange={onPaymentMethodChange} onCheckout={onCheckout} />
				</div>
			</div>
		</>
	)
}
