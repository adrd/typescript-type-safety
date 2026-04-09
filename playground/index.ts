// Generic Constraints

// 🐨 Create a function `getId` that:
// - Takes any object type with an `id: string` property
// - Returns the id
// 💰 Limit ItemWithId to objects with an id property
function getId<ItemWithId extends { id: string }>(object: ItemWithId): string {
	return object.id
}

// 🐨 Create a function `getProperty` that:
// - Takes an object ObjectType and a key Key (where Key is a key of ObjectType)
// - Returns the value at that key with correct type
// 💰 Make sure the return type matches the property type
function getProperty<ObjectType, Key extends keyof ObjectType>(object: ObjectType, key: Key): ObjectType[Key] {
	return object[key]
}

const user = { id: '1', name: 'Alice', email: 'alice@example.com' }
console.log(getId(user))                    // '1'
console.log(getProperty(user, 'email'))     // 'alice@example.com'

// 🐨 Create a function `merge` that:
// - Takes two objects of types Left and Right (both must be objects)
// - Returns a merged object of type Left & Right
// 💰 Both parameters should be objects
function merge<Left extends object, Right extends object>(left: Left, right: Right): Left & Right {
	const obj = {
		...left,
		...right
	}

	return obj
}

const merged = merge({ a: 1 }, { b: 2 })    // { a: 1, b: 2 }
console.log(merged)

// 🐨 Export `getId`, `getProperty`, and `merge`. Tests import these
// by name and check inferred types.
export { getId, getProperty, merge }
