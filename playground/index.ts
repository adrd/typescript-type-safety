// Type Guards (Predicate Functions)

export type TextInput = string | Array<string>

// 🐨 Create a type guard `isStringArray` that checks if a value is an array of strings
// 💰 Use Array.isArray and verify each item is a string
function isStringArray(value: unknown): value is Array<string> {
    if (Array.isArray(value) && value.every(item => typeof item === "string")) {
        return true
    }

    return false
}

// 🐨 update this function to use the type guard
function normalizeText(input: TextInput) {
	if (isStringArray(input)) {
		return input.join(' ').trim()
	}

	return input.trim()
}

// Different user types
type AdminUser = { permissions: Array<string> }
type RegularUser = { subscription: 'free' | 'premium' }
type GuestUser = { guestCode: string }

export type User = AdminUser | RegularUser | GuestUser

// 🐨 Create type guards:
// - `isAdminUser` (permissions array)
// - `isRegularUser` (subscription string)
// - `isGuestUser` (guestCode string)
// 💰 These should return `value is ...` so TypeScript narrows
function isAdminUser(value: unknown): value is AdminUser {
    if (typeof value === 'object' && value !== null && 'permissions' in value &&
        Array.isArray((value as AdminUser).permissions) &&
        (value as AdminUser).permissions.every(
			(permission) => typeof permission === 'string',
		)
    )
        return true

    return false
}

function isRegularUser(value: unknown): value is RegularUser {
    return (typeof value === 'object' && value !== null && 'subscription' in value &&
            ((value as RegularUser).subscription === 'free' ||
			    (value as RegularUser).subscription === 'premium'))
}

function isGuestUser(value: unknown): value is GuestUser {
    return (typeof value === 'object' && value !== null && 'guestCode' in value &&
            typeof (value as GuestUser).guestCode === 'string')
}

// 🐨 update this function to use the type guards
function describeUser(user: User) {
	if (isAdminUser(user)) {
		return `Admin with ${user.permissions.length} permissions`
	}
    
	if (isRegularUser(user)) {
		return `Regular user (${user.subscription})`
	}

	return 'Guest user'
}

// 🐨 Export `isStringArray`, `normalizeText`, `isAdminUser`, `isRegularUser`,
// `isGuestUser`, and `describeUser`. Tests import these by name and check behavior.
export { isStringArray, normalizeText, isAdminUser, isRegularUser, isGuestUser, describeUser }
