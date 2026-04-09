// Extending Interfaces

// 🐨 Create a Timestamps interface with:
// - createdAt: Date
// - updatedAt: Date
interface Timestamps {
	createdAt: Date
	updatedAt: Date
}

// 🐨 Create a base Entity interface that extends Timestamps with:
// - id: string
interface Entity extends Timestamps {
	id: string
}

// 🐨 Create a User interface that extends Entity with:
// - name: string
// - email: string
interface User extends Entity {
	name: string,
	email: string
}

// 🐨 Create a Product interface that extends Entity with:
// - name: string
// - price: number
interface Product extends Entity {
	name: string,
	price: number
}

// 🐨 Create an AuditLog interface that extends Timestamps with:
// - action: string
// - userId: string
interface AuditLog extends Timestamps {
	action: string,
	userId: string
}

// 🐨 Create sample `user`, `product`, `log`, and `entity` values that match your
// interfaces.
const user: User = {
	id: 'user-1',
	createdAt: new Date(),
	updatedAt: new Date(),
	name: 'Alice',
	email: 'alice@example.com',
}

const product: Product = {
	id: 'prod-1',
	createdAt: new Date(),
	updatedAt: new Date(),
	name: 'Widget',
	price: 29.99,
}

const log: AuditLog = {
	createdAt: new Date(),
	updatedAt: new Date(),
	action: 'USER_LOGIN',
	userId: user.id,
}

const entity: Entity = {
	id: 'test-id',
	createdAt: new Date('2024-01-01T00:00:00.000Z'),
	updatedAt: new Date('2024-01-02T00:00:00.000Z'),
}

console.log(user)
console.log(product)
console.log(log)
console.log(entity)

// 🐨 Export `user`, `product`, `log`, and `entity`. Tests import these by name
// and check their shapes.
export { user, product, log, entity }
