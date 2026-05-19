import {
	findPizzaExtraIngredientById,
	findPizzaFlavorById,
	pizzaCrustTypes,
	pizzaDoughTypes,
	pizzaSizes,
	type CartItem,
	type CustomerInfo,
	type Drink,
	type Order,
	type PaymentMethod,
	type PizzaCrustType,
	type PizzaDoughType,
	type PizzaSize,
	type SelectedFlavor,
} from './delivery-domain'

export interface PizzaDraft {
	size: PizzaSize
	crust: PizzaCrustType
	dough: PizzaDoughType
	flavorQty: number
	flavors: Array<SelectedFlavor | undefined>
	observations: string
}

export interface ToggleFlavorIngredientResult {
	flavor: SelectedFlavor
	error?: string
}

export function createInitialPizzaDraft(): PizzaDraft {
	return {
		size: pizzaSizes[1],
		crust: pizzaCrustTypes[0],
		dough: pizzaDoughTypes[0],
		flavorQty: 1,
		flavors: [],
		observations: '',
	}
}

export function createInitialCustomerInfo(): CustomerInfo {
	return {
		name: '',
		address: '',
		phone: '',
		email: '',
	}
}

export function buildSelectedFlavor(flavorId: string, sizeId: PizzaSize['id']): SelectedFlavor | undefined {
	const flavorMeta = findPizzaFlavorById(flavorId)
	if (!flavorMeta || !flavorMeta.available) return undefined

	return {
		id: flavorMeta.id,
		name: flavorMeta.name,
		price: flavorMeta.prices[sizeId],
		ingredients: [...flavorMeta.ingredients],
		extraIngredients: [],
	}
}

export function toggleFlavorIngredient(flavor: SelectedFlavor, ingredientId: string): ToggleFlavorIngredientResult {
	const hasIngredient = flavor.ingredients.includes(ingredientId)

	if (hasIngredient) {
		if (flavor.ingredients.length <= 1) {
			return {
				flavor,
				error: 'A pizza deve ter pelo menos um ingrediente.',
			}
		}

		return {
			flavor: {
				...flavor,
				ingredients: flavor.ingredients.filter((ingredient) => ingredient !== ingredientId),
			},
		}
	}

	return {
		flavor: {
			...flavor,
			ingredients: [...flavor.ingredients, ingredientId],
		},
	}
}

export function toggleFlavorExtra(flavor: SelectedFlavor, extraId: string, flavorQty: number): SelectedFlavor {
	const existingExtra = flavor.extraIngredients.find((extra) => extra.id === extraId)
	const extraMeta = findPizzaExtraIngredientById(extraId)
	if (!extraMeta || !extraMeta.available) return flavor

	if (existingExtra) {
		return {
			...flavor,
			extraIngredients: flavor.extraIngredients.filter((extra) => extra.id !== extraId),
		}
	}

	const extraPrice = extraMeta.price > 0 ? extraMeta.price / Math.max(flavorQty, 1) : 0
	return {
		...flavor,
		extraIngredients: [...flavor.extraIngredients, { id: extraMeta.id, price: extraPrice }],
	}
}

export function calculatePizzaPrice(flavors: SelectedFlavor[], crust: PizzaCrustType, dough: PizzaDoughType): number {
	let price = crust.price + dough.price

	if (flavors.length === 0) return price

	const maxFlavorPrice = Math.max(...flavors.map((flavor) => flavor.price))
	price += maxFlavorPrice

	flavors.forEach((flavor) => {
		flavor.extraIngredients.forEach((extra) => {
			price += extra.price
		})
	})

	return price
}

export function canAddPizzaDraft(draft: PizzaDraft): { valid: boolean; reason?: string } {
	if (draft.flavors.length < draft.flavorQty || draft.flavors.some((flavor) => !flavor)) {
		return {
			valid: false,
			reason: 'Você deve selecionar todos os sabores antes de adicionar a pizza.',
		}
	}

	return { valid: true }
}

export function createPizzaCartItem(draft: PizzaDraft, id: number): Extract<CartItem, { type: 'pizza' }> {
	const flavors = draft.flavors.filter((flavor): flavor is SelectedFlavor => Boolean(flavor))

	return {
		id,
		qty: 1,
		type: 'pizza',
		price: calculatePizzaPrice(flavors, draft.crust, draft.dough),
		data: {
			size: draft.size,
			qtyFlavors: draft.flavorQty,
			flavors,
			crust: draft.crust,
			dough: draft.dough,
			observations: draft.observations,
		},
	}
}

export function createProductCartItem(product: Drink, id: number): Extract<CartItem, { type: 'product' }> {
	return {
		id,
		qty: 1,
		type: 'product',
		price: product.price,
		data: {
			id: product.id,
			name: product.name,
		},
	}
}

export function addCartItem(cart: CartItem[], item: CartItem): CartItem[] {
	if (item.type === 'product') {
		const existing = cart.find((cartItem) => cartItem.type === 'product' && cartItem.data.id === item.data.id)
		if (existing) {
			return cart.map((cartItem) => (cartItem.id === existing.id ? { ...cartItem, qty: cartItem.qty + item.qty } : cartItem))
		}
	}

	return [...cart, item]
}

export function removeCartItem(cart: CartItem[], itemId: number): CartItem[] {
	return cart.filter((item) => item.id !== itemId)
}

export function increaseCartItemQty(cart: CartItem[], itemId: number): CartItem[] {
	return cart.map((item) => (item.id === itemId ? { ...item, qty: item.qty + 1 } : item))
}

export function decreaseCartItemQty(cart: CartItem[], itemId: number): CartItem[] {
	return cart.map((item) => (item.id === itemId ? { ...item, qty: Math.max(item.qty - 1, 1) } : item))
}

export function calculateCartTotal(cart: CartItem[]): number {
	return cart.reduce((total, item) => total + item.price * item.qty, 0)
}

export function buildOrder(customer: CustomerInfo, cart: CartItem[], paymentMethod: PaymentMethod): Order {
	return {
		customer,
		cart,
		total: calculateCartTotal(cart),
		paymentMethod,
	}
}
