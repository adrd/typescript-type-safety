// Record Types
// Building lookup tables with type aliases

type User = {
	id: string
	name: string
	role: string
}

const users: Array<User> = [
	{ id: 'u1', name: 'Ava', role: 'admin' },
	{ id: 'u2', name: 'Ben', role: 'member' },
]

// 🐨 Create a UsersById type using Record to map IDs to User
// 🦺 Use string keys for IDs
type UsersById = Record<string, User>

// 🐨 Create a RoleCounts type using Record to map role strings to numbers
// 🦺 Use string keys for the role names
type RoleCounts = Record<string, number>

// 🐨 Create a usersById object that matches UsersById
const usersById: UsersById = {
	u1: users[0],
	u2: users[1],
}

console.log('Users by ID:', usersById)

// 🐨 Create a roleCounts object that matches RoleCounts
const roleCounts: RoleCounts = {
	admin: 1,
	member: 1,
}

console.log('Role counts:', roleCounts)

// 🐨 Export `usersById` and `roleCounts`. Tests import these by name and check
// that the values match your Record-based types.
export { usersById, roleCounts }
