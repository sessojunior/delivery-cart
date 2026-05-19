import { paymentMethods, type CustomerInfo, type Order, type PaymentMethod } from '../../lib/delivery-domain'

import OrderSummary from './order-summary'

export interface OrderFormProps {
	customer: CustomerInfo
	paymentMethod: PaymentMethod
	order: Order | null
	onCustomerFieldChange(field: keyof CustomerInfo, value: string): void
	onPaymentMethodChange(paymentMethod: PaymentMethod): void
	onCheckout(): void
}

export default function OrderForm({ customer, paymentMethod, order, onCustomerFieldChange, onPaymentMethodChange, onCheckout }: OrderFormProps) {
	return (
		<div>
			<h2 className='mb-4 text-2xl font-bold'>Informações do pedido</h2>

			<label className='mb-4 block'>
				Nome:
				<input type='text' value={customer.name} onChange={(event) => onCustomerFieldChange('name', event.target.value)} className='mt-1 w-full rounded border border-gray-300 p-2' />
			</label>

			<label className='mb-4 block'>
				Endereço:
				<input type='text' value={customer.address} onChange={(event) => onCustomerFieldChange('address', event.target.value)} className='mt-1 w-full rounded border border-gray-300 p-2' />
			</label>

			<label className='mb-4 block'>
				Telefone:
				<input type='text' value={customer.phone} onChange={(event) => onCustomerFieldChange('phone', event.target.value)} className='mt-1 w-full rounded border border-gray-300 p-2' />
			</label>

			<label className='mb-4 block'>
				E-mail:
				<input type='email' value={customer.email} onChange={(event) => onCustomerFieldChange('email', event.target.value)} className='mt-1 w-full rounded border border-gray-300 p-2' />
			</label>

			<label className='mb-6 block'>
				Forma de Pagamento:
				<select value={paymentMethod} onChange={(event) => onPaymentMethodChange(event.target.value as PaymentMethod)} className='mt-1 w-full rounded border border-gray-300 p-2'>
					{paymentMethods.map((method) => (
						<option key={method.id} value={method.id}>
							{method.label}
						</option>
					))}
				</select>
			</label>

			<button onClick={onCheckout} className='w-full rounded bg-green-500 p-2 text-white transition hover:bg-green-600'>
				Finalizar pedido
			</button>

			{order && <OrderSummary order={order} />}
		</div>
	)
}
