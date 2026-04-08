const routes = {
	home: '/',
	login: '/login',
	settings: '/settings',
} as const

// 🐨 Create a `RouteName` type using `keyof typeof routes`
type RouteName = keyof typeof routes

// 🐨 Create a `RoutePath` type from the values of `routes`
type RoutePath = typeof routes[RouteName]
// or 
// type RoutePath = (typeof routes)[RouteName] 

// Array example
const locales = ['en-US', 'es-ES', 'fr-FR'] as const
type Locale = (typeof locales)[number]

function formatLocale(locale: Locale) {
	return locale.toLowerCase()
}

console.log(formatLocale("fr-FR"))

// 🐨 Add `as const` so this stays the literal '/'
const defaultRoute: '/' = routes.home

// 🐨 Implement `getRoutePath` to return the path for a route name
function getRoutePath(name: RouteName) {
	return routes[name]
}

console.log(getRoutePath("home"))
console.log(getRoutePath("login"))
console.log(getRoutePath("settings"))

// 🐨 Export `routes`, `defaultRoute`, and `getRoutePath` for tests.
export { routes, defaultRoute, getRoutePath }
