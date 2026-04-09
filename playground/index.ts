// Defining Object Shapes with Interfaces

// 🐨 Create a Product interface with:
// - id: string
// - name: string
// - price: number
// - status: 'active' | 'inactive' | 'discontinued'
// - description?: string (optional)
interface Product {
	id: string,
	name: string,
	price: number,
	status: 'active' | 'inactive' | 'discontinued'
	description?: string
}

// 🐨 Create a function `getProductSummary` that takes a Product
// and returns a string summary
function getProductSummary(product: Product): string {
	const desc = product.description ?? 'No description'
	
	return `${product.name} - $${product.price}: ${desc}`
}

// 🐨 Create sample `product` and `productWithDesc` values that
// match your interface.
const product: Product = {
	id: 'p-1',
	name: 'Laptop',
	price: 29.99,
	status: 'active'
}

const productWithDesc: Product = {
	...product,
	description: 'Laptop description'
}

console.log(getProductSummary(product))
console.log(getProductSummary(productWithDesc))

// 🐨 Export `getProductSummary`, `product`, and `productWithDesc`.
// Tests import these by name and check behavior and shapes.
export { getProductSummary, product, productWithDesc }
