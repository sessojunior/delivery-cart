'use client'

import { useCallback, useMemo, useState } from 'react'

import DeliveryPageView from './delivery-page-view'
import {
	addCartItem,
	buildOrder,
	buildSelectedFlavor,
	canAddPizzaDraft,
	calculateCartTotal,
	createInitialCustomerInfo,
	createInitialPizzaDraft,
	createPizzaCartItem,
	createProductCartItem,
	toggleFlavorExtra,
	toggleFlavorIngredient,
	type PizzaDraft,
} from '../lib/delivery-logic'
import {
	type CartItem,
	type CustomerInfo,
	type Drink,
	type Order,
	type PaymentMethod,
	type SelectedFlavor,
} from '../lib/delivery-domain'

const initialPizzaDraft = createInitialPizzaDraft()

export default function DeliveryPageClient() {
	const [selectedSize, setSelectedSize] = useState(initialPizzaDraft.size)
	const [selectedCrust, setSelectedCrust] = useState(initialPizzaDraft.crust)
	const [selectedDough, setSelectedDough] = useState(initialPizzaDraft.dough)
	const [selectFlavorQty, setSelectFlavorQty] = useState<number>(initialPizzaDraft.flavorQty)
	const [selectedFlavors, setSelectedFlavors] = useState<Array<SelectedFlavor | undefined>>([])
	const [observations, setObservations] = useState<string>(initialPizzaDraft.observations)
	const [cart, setCart] = useState<CartItem[]>([])
	const [customer, setCustomer] = useState<CustomerInfo>(() => createInitialCustomerInfo())
	const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cartao')
	const [order, setOrder] = useState<Order | null>(null)

	const totalCartPrice = useMemo(() => calculateCartTotal(cart), [cart])

	const createCartItemId = useCallback(() => Math.floor(Math.random() * 10 ** 8), [])

	const handleResetSelections = useCallback(() => {
		setSelectedSize(initialPizzaDraft.size)
		setSelectedCrust(initialPizzaDraft.crust)
		setSelectedDough(initialPizzaDraft.dough)
		setSelectFlavorQty(initialPizzaDraft.flavorQty)
		setSelectedFlavors([])
		setObservations(initialPizzaDraft.observations)
	}, [])

	const handleSize = useCallback((size: typeof initialPizzaDraft.size) => {
		setSelectedSize(size)
		setSelectFlavorQty(1)
		setSelectedFlavors([])
	}, [])

	const handleCrust = useCallback((crust: typeof initialPizzaDraft.crust) => {
		setSelectedCrust(crust)
	}, [])

	const handleDough = useCallback((dough: typeof initialPizzaDraft.dough) => {
		setSelectedDough(dough)
	}, [])

	const handleFlavorQty = useCallback((flavorQty: number) => {
		setSelectFlavorQty(flavorQty)
		setSelectedFlavors((current) => current.slice(0, flavorQty))
	}, [])

	const handleFlavor = useCallback(
		(index: number, flavorId: string) => {
			if (flavorId === '') {
				setSelectedFlavors((current) => {
					const nextFlavors = [...current]
					nextFlavors[index] = undefined
					return nextFlavors
				})
				return
			}

			const flavor = buildSelectedFlavor(flavorId, selectedSize.id)
			if (!flavor) return

			setSelectedFlavors((current) => {
				const nextFlavors = [...current]
				nextFlavors[index] = flavor
				return nextFlavors
			})
		},
		[selectedSize.id],
	)

	const handleFlavorIngredient = useCallback((flavorIndex: number, ingredientId: string) => {
		setSelectedFlavors((current) => {
			const flavor = current[flavorIndex]
			if (!flavor) return current

			const result = toggleFlavorIngredient(flavor, ingredientId)
			if (result.error) {
				alert(result.error)
				return current
			}

			const nextFlavors = [...current]
			nextFlavors[flavorIndex] = result.flavor
			return nextFlavors
		})
	}, [])

	const handleFlavorExtra = useCallback((flavorIndex: number, extraId: string) => {
		setSelectedFlavors((current) => {
			const flavor = current[flavorIndex]
			if (!flavor) return current

			const nextFlavors = [...current]
			nextFlavors[flavorIndex] = toggleFlavorExtra(flavor, extraId, selectFlavorQty)
			return nextFlavors
		})
	}, [selectFlavorQty])

	const handleObservations = useCallback((obs: string) => {
		setObservations(obs)
	}, [])

	const handleCustomerFieldChange = useCallback(<K extends keyof CustomerInfo>(field: K, value: CustomerInfo[K]) => {
		setCustomer((current) => ({
			...current,
			[field]: value,
		}))
	}, [])

	const handlePaymentChange = useCallback((method: PaymentMethod) => {
		setPaymentMethod(method)
	}, [])

	const handleAddPizza = useCallback(() => {
		const draft: PizzaDraft = {
			size: selectedSize,
			crust: selectedCrust,
			dough: selectedDough,
			flavorQty: selectFlavorQty,
			flavors: selectedFlavors,
			observations,
		}

		const validation = canAddPizzaDraft(draft)
		if (!validation.valid) {
			alert(validation.reason)
			return
		}

		setCart((current) => addCartItem(current, createPizzaCartItem(draft, createCartItemId())))
		handleResetSelections()
	}, [createCartItemId, handleResetSelections, observations, selectFlavorQty, selectedCrust, selectedDough, selectedFlavors, selectedSize])

	const handleAddDrink = useCallback(
		(drink: Drink) => {
			setCart((current) => addCartItem(current, createProductCartItem(drink, createCartItemId())))
		},
		[createCartItemId],
	)

	const handleRemoveCartItem = useCallback((itemId: number) => {
		setCart((current) => current.filter((item) => item.id !== itemId))
	}, [])

	const handleIncreaseCartItemQty = useCallback((itemId: number) => {
		setCart((current) => current.map((item) => (item.id === itemId ? { ...item, qty: item.qty + 1 } : item)))
	}, [])

	const handleDecreaseCartItemQty = useCallback((itemId: number) => {
		setCart((current) => current.map((item) => (item.id === itemId ? { ...item, qty: Math.max(item.qty - 1, 1) } : item)))
	}, [])

	const handleCheckout = useCallback(() => {
		if (cart.length === 0) {
			alert('Adicione itens ao carrinho antes de finalizar o pedido.')
			return
		}

		if (!customer.name || !customer.address || !customer.phone || !customer.email) {
			alert('Preencha todos os dados do cliente antes de finalizar o pedido.')
			return
		}

		const orderDetails = buildOrder(customer, cart, paymentMethod)
		setOrder(orderDetails)

		console.log('Order final:', orderDetails)
		alert('Seu pedido foi realizado com sucesso! Verifique o console para detalhes.')
	}, [cart, customer, paymentMethod])

	return (
		<DeliveryPageView
			selectedSize={selectedSize}
			selectedCrust={selectedCrust}
			selectedDough={selectedDough}
			selectFlavorQty={selectFlavorQty}
			selectedFlavors={selectedFlavors}
			observations={observations}
			cart={cart}
			customer={customer}
			paymentMethod={paymentMethod}
			order={order}
			totalCartPrice={totalCartPrice}
			onSizeChange={handleSize}
			onCrustChange={handleCrust}
			onDoughChange={handleDough}
			onFlavorQtyChange={handleFlavorQty}
			onFlavorChange={handleFlavor}
			onFlavorIngredientChange={handleFlavorIngredient}
			onFlavorExtraChange={handleFlavorExtra}
			onObservationsChange={handleObservations}
			onCustomerFieldChange={handleCustomerFieldChange}
			onPaymentMethodChange={handlePaymentChange}
			onAddPizza={handleAddPizza}
			onAddDrink={handleAddDrink}
			onRemoveCartItem={handleRemoveCartItem}
			onIncreaseCartItemQty={handleIncreaseCartItemQty}
			onDecreaseCartItemQty={handleDecreaseCartItemQty}
			onCheckout={handleCheckout}
		/>
	)
}
