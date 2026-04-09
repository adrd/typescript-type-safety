// Declaration Merging

// 🐨 Declare Config in the global scope using: declare global { interface Config { ... } }
// 💰 This allows the interface to be merged across multiple files
// - appName: string
declare global {
	interface Config {
		appName: string
	}
}

// 🐨 Import the config-augment module to activate declaration merging
// 💰 You'll need to use: import './config-augment.ts'
import './config-augment.ts'

// 🐨 Create a `config` object that satisfies the merged Config interface
// (it should have appName, theme, and maxConnections)
// 💰 The Config interface will be merged with properties from config-augment.ts
const config: Config = {
	appName: 'App-1',
	theme: 'light',
	maxConnections: 1
}

// 🐨 Create a `getTheme` function that takes a Config and returns its theme
function getTheme(config: Config): "light" | "dark" {
	return config.theme
}

console.log(getTheme(config))

// 🐨 Export `config` and `getTheme`. Tests import these by name.
export { config, getTheme }
