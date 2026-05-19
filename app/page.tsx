import type { Metadata } from 'next'

import DeliveryPageClient from '../components/delivery-page-client'

export const metadata: Metadata = {
	title: 'Delivery Cart',
	description: 'Monte pizzas, acompanhe o carrinho e finalize pedidos de demonstração.',
}

export default function Page() {
	return <DeliveryPageClient />
}
