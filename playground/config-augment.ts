// 🐨 Use declare global to augment the Config interface from index.ts
// 💰 Use: declare global { interface Config { ... } }
// 💰 This tells TypeScript to merge this Config interface with the global one
declare global {
    interface Config {

    }
}

// 🐨 Add a `theme` property to Config:
// - theme: 'light' | 'dark'
interface Config {
    theme: 'light' | 'dark'
}

// 🐨 Add a `maxConnections` property to Config:
// - maxConnections: number
interface Config {
    maxConnections: number
}