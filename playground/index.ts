// Order Management System
// Using string enums for status values

// 🐨 Create an enum `OrderStatus` with values:
// - Pending = 'pending'
// - Processing = 'processing'
// - Shipped = 'shipped'
// - Delivered = 'delivered'
enum OrderStatus {
	Pending = 'pending',
	Processing = 'processing',
	Shipped = 'shipped',
	Delivered = 'delivered'
}

// 🐨 Create an order object with:
// - id: string
// - status: OrderStatus
// - customerName: string
const order = {
	id: 'order-1',
	status: OrderStatus.Pending,
	customerName: 'Kent'
}

console.log(order)

// 🐨 Create a function `getStatusMessage` that takes an OrderStatus
// and returns a user-friendly message
function getStatusMessage(orderStatus: OrderStatus) {
	switch (orderStatus) {
		case OrderStatus.Pending: {
			return 'Your order is pending confirmation'
		}
		case OrderStatus.Processing: {
			return 'Your order is being processed'
		}
		case OrderStatus.Shipped: {
			return 'Your order has been shipped!'
		}
		case OrderStatus.Delivered: {
			return 'Your order has been delivered'
		}
	}
}

console.log(getStatusMessage(order.status))

// Update status and check again
order.status = OrderStatus.Shipped
console.log(getStatusMessage(order.status))

// 🐨 Export `OrderStatus`, `order`, and `getStatusMessage`. Tests import these
// by name and check the status message output.
export { OrderStatus, order, getStatusMessage }
