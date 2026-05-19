export type PizzaSizeId = 'P' | 'M' | 'G' | 'GG'

export interface PizzaSize {
	id: PizzaSizeId
	name: string
	description: string
	size: string
	maxQtyFlavors: number
	available: boolean
}

export interface PizzaFlavor {
	id: string
	name: string
	ingredients: string[]
	prices: Record<PizzaSize['id'], number>
	available: boolean
}

export interface PizzaCrustType {
	id: string
	name: string
	price: number
	available: boolean
}

export interface PizzaDoughType {
	id: string
	name: string
	price: number
	available: boolean
}

export interface PizzaIngredient {
	id: string
	name: string
}

export interface PizzaExtraIngredient {
	id: string
	name: string
	price: number
	available: boolean
}

export interface Drink {
	id: string
	name: string
	price: number
	stock: number
}

export interface SelectedFlavor {
	id: string
	name: string
	price: number
	ingredients: string[]
	extraIngredients: Array<{ id: string; price: number }>
}

export type PaymentMethod = 'cartao' | 'dinheiro'

export interface PaymentMethodOption {
	id: PaymentMethod
	label: string
}

export type CartItem =
	| {
			id: number
			qty: number
			type: 'pizza'
			price: number
			data: {
				size: PizzaSize
				qtyFlavors: number
				flavors: SelectedFlavor[]
				crust: PizzaCrustType
				dough: PizzaDoughType
				observations: string
			}
	  }
	| {
			id: number
			qty: number
			type: 'product'
			price: number
			data: {
				id: Drink['id']
				name: string
			}
	  }

export interface CustomerInfo {
	name: string
	address: string
	phone: string
	email: string
}

export interface Order {
	customer: CustomerInfo
	cart: CartItem[]
	total: number
	paymentMethod: PaymentMethod
}

export const pizzaSizes: PizzaSize[] = [
	{ id: 'P', name: 'Pequena', description: '4 fatias', size: '35 cm', maxQtyFlavors: 1, available: true },
	{ id: 'M', name: 'Média', description: '4 fatias', size: '30 cm', maxQtyFlavors: 2, available: true },
	{ id: 'G', name: 'Grande', description: '8 fatias', size: '35 cm', maxQtyFlavors: 3, available: true },
	{ id: 'GG', name: 'Gigante', description: '8 fatias', size: '40 cm', maxQtyFlavors: 4, available: false },
]

export const pizzaFlavors: PizzaFlavor[] = [
	{
		id: 'MARGUERITA',
		name: 'Marguerita',
		ingredients: ['TOMATE', 'MUSSARELA', 'MANJERICAO'],
		prices: { P: 24, M: 31, G: 45, GG: 69 },
		available: true,
	},
	{
		id: 'PEPERONI',
		name: 'Pepperoni',
		ingredients: ['PEPPERONI', 'MUSSARELA'],
		prices: { P: 25, M: 32, G: 46, GG: 70 },
		available: true,
	},
	{
		id: 'FRANGO_CATUPIRY',
		name: 'Frango com Catupiry',
		ingredients: ['FRANGO', 'CATUPIRY', 'CEBOLA', 'TOMATE'],
		prices: { P: 26, M: 33, G: 47, GG: 71 },
		available: true,
	},
]

export const pizzaCrustTypes: PizzaCrustType[] = [
	{ id: 'NORMAL', name: 'Normal', price: 0, available: true },
	{ id: 'CHEDDAR', name: 'Com Cheddar', price: 5, available: true },
	{ id: 'CATUPIRY', name: 'Com Catupiry', price: 5, available: true },
]

export const pizzaDoughTypes: PizzaDoughType[] = [
	{ id: 'TRADICIONAL', name: 'Tradicional', price: 0, available: true },
	{ id: 'SEM_LACTOSE', name: 'Sem lactose', price: 5, available: true },
]

export const pizzaIngredients: PizzaIngredient[] = [
	{ id: 'TOMATE', name: 'Tomate' },
	{ id: 'MUSSARELA', name: 'Mussarela' },
	{ id: 'CEBOLA', name: 'Cebola' },
	{ id: 'MANJERICAO', name: 'Manjericão' },
	{ id: 'PEPPERONI', name: 'Pepperoni' },
	{ id: 'CATUPIRY', name: 'Catupiry' },
	{ id: 'FRANGO', name: 'Frango' },
]

export const pizzaExtraIngredients: PizzaExtraIngredient[] = [
	{ id: 'AZEITONA', name: 'Azeitona', price: 3, available: true },
	{ id: 'MILHO', name: 'Milho', price: 3, available: false },
	{ id: 'BACON', name: 'Bacon', price: 5, available: true },
]

export const drinks: Drink[] = [
	{ id: 'SODA_LIMONADA', name: 'Soda Limonada', price: 6, stock: 5 },
	{ id: 'COCACOLA', name: 'Coca Cola', price: 7, stock: 4 },
	{ id: 'GUARANA', name: 'Guaraná', price: 5, stock: 8 },
	{ id: 'AGUA', name: 'Água', price: 2, stock: 9 },
]

export const paymentMethods: PaymentMethodOption[] = [
	{ id: 'cartao', label: 'Cartão' },
	{ id: 'dinheiro', label: 'Dinheiro' },
]

export function findPizzaFlavorById(flavorId: string) {
	return pizzaFlavors.find((flavor) => flavor.id === flavorId)
}

export function findPizzaCrustById(crustId: string) {
	return pizzaCrustTypes.find((crust) => crust.id === crustId)
}

export function findPizzaDoughById(doughId: string) {
	return pizzaDoughTypes.find((dough) => dough.id === doughId)
}

export function findPizzaIngredientById(ingredientId: string) {
	return pizzaIngredients.find((ingredient) => ingredient.id === ingredientId)
}

export function findPizzaExtraIngredientById(extraId: string) {
	return pizzaExtraIngredients.find((extra) => extra.id === extraId)
}

export function getPizzaIngredientName(ingredientId: string) {
	return findPizzaIngredientById(ingredientId)?.name ?? ingredientId
}

export function getPizzaExtraIngredientName(extraId: string) {
	return findPizzaExtraIngredientById(extraId)?.name ?? extraId
}

export function getPaymentMethodLabel(paymentMethod: PaymentMethod) {
	return paymentMethods.find((method) => method.id === paymentMethod)?.label ?? paymentMethod
}
