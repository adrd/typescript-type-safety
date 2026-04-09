// Understanding any vs unknown

// Example of `any` - no type checking
function dangerousProcess(value: any): string {
	// These all compile but might crash at runtime!
	return value.toUpperCase()
}

console.log(dangerousProcess('example'))
// console.log(dangerousProcess(123))

// 🐨 Rewrite this function using `unknown` instead of `any`.
// Handle string, number, and at least one other type safely.
function safeProcess(value: unknown): string {
	
	if (typeof value === 'string') {
		return value.toUpperCase()
	}

	
	if (typeof value === 'number') {
		return value.toFixed(2)
	}

	if (typeof value === 'boolean')
		return value ? 'true' : 'false'

	return String(value)
}

console.log(safeProcess('example'))
console.log(safeProcess(19.99))
console.log(safeProcess(true))

// 🐨 Export `safeProcess`. Tests import it by name and check runtime behavior.
export { safeProcess }
