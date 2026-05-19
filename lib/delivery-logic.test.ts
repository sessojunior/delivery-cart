import { describe, expect, it } from 'vitest'

import {
	addCartItem,
	buildOrder,
	buildSelectedFlavor,
	calculateCartTotal,
	calculatePizzaPrice,
	canAddPizzaDraft,
	createInitialCustomerInfo,
	createInitialPizzaDraft,
	createPizzaCartItem,
	createProductCartItem,
	decreaseCartItemQty,
	increaseCartItemQty,
	removeCartItem,
	toggleFlavorExtra,
	toggleFlavorIngredient,
	type PizzaDraft,
} from './delivery-logic'
import {
	drinks,
	pizzaCrustTypes,
	pizzaDoughTypes,
	pizzaSizes,
	type CartItem,
	type SelectedFlavor,
} from './delivery-domain'

describe('delivery logic', () => {
	it('returns the expected initial pizza draft and customer info', () => {
		const draft = createInitialPizzaDraft()
		const customer = createInitialCustomerInfo()

		expect(draft).toEqual({
			size: pizzaSizes[1],
			crust: pizzaCrustTypes[0],
			dough: pizzaDoughTypes[0],
			flavorQty: 1,
			flavors: [],
			observations: '',
		})
		expect(customer).toEqual({
			name: '',
			address: '',
			phone: '',
			email: '',
		})
	})

	it('builds a selected flavor with the correct price for the chosen size', () => {
		const flavor = buildSelectedFlavor('MARGUERITA', 'G')

		expect(flavor).toBeDefined()
		expect(flavor?.price).toBe(45)
		expect(flavor?.ingredients).toEqual(['TOMATE', 'MUSSARELA', 'MANJERICAO'])
	})

	it('returns undefined for an unknown flavor and keeps unavailable extras untouched', () => {
		expect(buildSelectedFlavor('DESCONHECIDO', 'M')).toBeUndefined()

		const flavor = buildSelectedFlavor('MARGUERITA', 'M')!
		expect(toggleFlavorExtra(flavor, 'MILHO', 2)).toBe(flavor)
	})

	it('prevents removing the last ingredient from a flavor', () => {
		const flavor: SelectedFlavor = {
			id: 'TESTE',
			name: 'Teste',
			price: 20,
			ingredients: ['UNICO'],
			extraIngredients: [],
		}

		const result = toggleFlavorIngredient(flavor, 'UNICO')

		expect(result.error).toBe('A pizza deve ter pelo menos um ingrediente.')
		expect(result.flavor.ingredients).toEqual(['UNICO'])
	})

	it('splits extra ingredient price across flavors and toggles it off', () => {
		const flavor = buildSelectedFlavor('PEPERONI', 'M')!

		const withExtra = toggleFlavorExtra(flavor, 'BACON', 2)
		expect(withExtra.extraIngredients).toEqual([{ id: 'BACON', price: 2.5 }])

		const withoutExtra = toggleFlavorExtra(withExtra, 'BACON', 2)
		expect(withoutExtra.extraIngredients).toEqual([])
	})

	it('returns the base price when a pizza has no flavors selected', () => {
		expect(calculatePizzaPrice([], pizzaCrustTypes[1], pizzaDoughTypes[1])).toBe(10)
	})

	it('validates pizza selections and calculates the cart item price', () => {
		const flavors = [buildSelectedFlavor('MARGUERITA', 'M')!, buildSelectedFlavor('PEPERONI', 'M')!]
		const draft: PizzaDraft = {
			size: pizzaSizes[1],
			crust: pizzaCrustTypes[1],
			dough: pizzaDoughTypes[1],
			flavorQty: 2,
			flavors,
			observations: 'sem cebola',
		}

		expect(canAddPizzaDraft(draft)).toEqual({ valid: true })
		expect(calculatePizzaPrice(flavors, draft.crust, draft.dough)).toBe(42)

		const pizza = createPizzaCartItem(draft, 123)
		expect(pizza.price).toBe(42)
		expect(pizza.data.qtyFlavors).toBe(2)
	})

	it('rejects incomplete pizza drafts', () => {
		const selectedFlavor = buildSelectedFlavor('MARGUERITA', 'M')!

		expect(
			canAddPizzaDraft({
				size: pizzaSizes[1],
				crust: pizzaCrustTypes[0],
				dough: pizzaDoughTypes[0],
				flavorQty: 2,
				flavors: [selectedFlavor],
				observations: '',
			}),
		).toEqual({ valid: false, reason: 'Você deve selecionar todos os sabores antes de adicionar a pizza.' })

		expect(
			canAddPizzaDraft({
				size: pizzaSizes[1],
				crust: pizzaCrustTypes[0],
				dough: pizzaDoughTypes[0],
				flavorQty: 2,
				flavors: [selectedFlavor, undefined],
				observations: '',
			}),
		).toEqual({ valid: false, reason: 'Você deve selecionar todos os sabores antes de adicionar a pizza.' })
	})

	it('creates product cart items with the expected shape', () => {
		const item = createProductCartItem(drinks[0], 999)

		expect(item).toEqual({
			id: 999,
			qty: 1,
			type: 'product',
			price: drinks[0].price,
			data: {
				id: drinks[0].id,
				name: drinks[0].name,
			},
		})
	})

	it('merges quantities when the same product is added again', () => {
		const firstDrink = createProductCartItem(drinks[1], 1)
		const repeatedDrink: CartItem = {
			id: 2,
			qty: 2,
			type: 'product',
			price: drinks[1].price,
			data: {
				id: drinks[1].id,
				name: drinks[1].name,
			},
		}

		const merged = addCartItem([firstDrink], repeatedDrink)

		expect(merged).toHaveLength(1)
		expect(merged[0]).toMatchObject({ qty: 3, data: { id: drinks[1].id } })
	})

	it('removes and updates cart item quantities safely', () => {
		const pizza = createPizzaCartItem(
			{
				size: pizzaSizes[1],
				crust: pizzaCrustTypes[0],
				dough: pizzaDoughTypes[0],
				flavorQty: 1,
				flavors: [buildSelectedFlavor('MARGUERITA', 'M')!],
				observations: '',
			},
			321,
		)
		const drink = createProductCartItem(drinks[2], 654)
		const cart = [pizza, { ...drink, qty: 2 }]

		expect(removeCartItem(cart, 321)).toEqual([{ ...drink, qty: 2 }])
		expect(increaseCartItemQty(cart, 654)).toEqual([pizza, { ...drink, qty: 3 }])
		expect(decreaseCartItemQty([{ ...drink, qty: 1 }], 654)).toEqual([{ ...drink, qty: 1 }])
		expect(decreaseCartItemQty([{ ...drink, qty: 3 }], 654)).toEqual([{ ...drink, qty: 2 }])
	})

	it('merges product cart items and builds a complete order', () => {
		const pizza = createPizzaCartItem(
			{
				size: pizzaSizes[1],
				crust: pizzaCrustTypes[1],
				dough: pizzaDoughTypes[1],
				flavorQty: 2,
				flavors: [buildSelectedFlavor('MARGUERITA', 'M')!, buildSelectedFlavor('PEPERONI', 'M')!],
				observations: '',
			},
			456,
		)
		const firstDrink = createProductCartItem(drinks[1], 1)
		const secondDrink = createProductCartItem(drinks[1], 2)

		const cart = addCartItem([pizza], firstDrink)
		const mergedCart = addCartItem(cart, secondDrink)

		expect(mergedCart).toHaveLength(2)
		expect(calculateCartTotal(mergedCart)).toBe(56)

		const order = buildOrder(
			{
				name: 'Ana',
				address: 'Rua 1',
				phone: '11999999999',
				email: 'ana@example.com',
			},
			mergedCart,
			'dinheiro',
		)

		expect(order.total).toBe(56)
		expect(order.paymentMethod).toBe('dinheiro')
	})
})
