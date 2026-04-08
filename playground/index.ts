// Creating Reusable Type Aliases

// 🐨 Create a type alias `User` with:
// - id: string
// - name: string
// - email: string
type User = {
    id: string,
    name: string,
    email: string
}

// 🐨 Create a `userSample` value using the User type
const userSample: User = {
	id: '1',
	name: 'Test User',
	email: 'test@example.com',
}

// 🐨 Create a function that takes a User and returns a greeting
function greet(user: User): string {
    return `Hello, ${user.name}!`
}

// 🐨 Create a type alias `Product` with:
// - id: string
// - name: string
// - price: number
// - inStock: boolean
type Product = {
    id: string,
    name: string,
    price: number,
    inStock: boolean
}

// 🐨 Create a `productSample` value using the Product type
const productSample: Product = {
    id: "p1",
    name: "Laptop",
    price: 19.99,
    inStock: true
}

// 🐨 Create a function that takes a Product and returns a formatted string
function formatProduct(product: Product): string {
	const status = product.inStock ? 'In Stock' : 'Out of Stock'
	return `${product.name} - $${product.price} (${status})`
}

console.log(greet(userSample)) 
console.log(formatProduct(productSample))

// 🦉 Alternative: Inference-first approach with typeof
// Instead of defining a type first, you can derive it from a value:
//
// const defaultUser = {
//   id: '1',
//   name: 'alice',
//   email: 'alice@test.com',
// } as const

// type UserType = typeof defaultUser

// const user: UserType = {
//     id: '1',
//     name: 'alice',
//     email: 'alice@test.com'
// }

// This is especially useful when you have a canonical "default" or "example"
// value. The type stays in sync with the value automatically!

// 🐨 Export `greet`, `formatProduct`, `userSample`, and `productSample`. Tests
// import these by name and will check their behavior and shapes.
export { greet, formatProduct, userSample, productSample }
