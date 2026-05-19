import { getPaymentMethodLabel, type Order } from '../../lib/delivery-domain'

export interface OrderSummaryProps {
	order: Order
}

const formatMoney = (value: number) => `R$ ${value.toFixed(2)}`

export default function OrderSummary({ order }: OrderSummaryProps) {
	return (
		<div className='mt-8 rounded border border-gray-300 bg-gray-50 p-4'>
			<h3 className='mb-2 text-lg font-semibold'>Resumo do Pedido</h3>
			<p>
				Cliente: <strong>{order.customer.name}</strong>
			</p>
			<p>Endereço: {order.customer.address}</p>
			<p>Telefone: {order.customer.phone}</p>
			<p>E-mail: {order.customer.email}</p>
			<p className='mt-2'>Pagamento: {getPaymentMethodLabel(order.paymentMethod)}</p>
			<p className='mt-2 font-medium'>Total pago: {formatMoney(order.total)}</p>
			<p className='mt-2 text-sm text-gray-500'>
				Verifique o console (F12) para os detalhes completos do objeto <code>order</code>.
			</p>
		</div>
	)
}
