const roles = {
	admin: {
		canDeleteUsers: true,
		canBanUsers: true,
	}, 
	// as const,
	editor: {
		canDeleteUsers: false,
		canBanUsers: true,
	},
	viewer: {
		canDeleteUsers: false,
		canBanUsers: false,
	},
} as const

// 🐨 Create a `Role` type from the keys of `roles`
console.log(typeof roles)
type Role = keyof typeof roles // "admin" | "editor" | "viewer"
 
// 🐨 Add `as const` to the `roles` object so this becomes `true`
const adminCanDelete: true = roles.admin.canDeleteUsers

// 🐨 Implement `canDeleteUsers` to return whether a role can delete users
function canDeleteUsers(role: Role) {
	return roles[role].canDeleteUsers
}

console.log(canDeleteUsers("admin"))
console.log(canDeleteUsers("editor"))
console.log(canDeleteUsers("viewer"))

// 🐨 Export `roles`, `adminCanDelete`, and `canDeleteUsers` for tests.
export { roles, adminCanDelete, canDeleteUsers }
