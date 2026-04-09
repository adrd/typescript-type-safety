// Generic Types and Interfaces

// 🐨 Create a LoadingState<Data> type that represents:
// - { status: 'idle' }
// - { status: 'loading' }
// - { status: 'success', data: Data }
// - { status: 'error', error: string }
// 💰 Model all four states with a generic discriminated union
// type LoadingState<Data = unknown> =
// 	| { status: 'idle' }
// 	| { status: 'loading' }
// 	| { status: 'success'; data: Data }
// 	| { status: 'error'; error: string }

// or

type IdleState = {
	status: 'idle'
}

type LoadState = {
	status: 'loading'
}

type SuccessState<Data> = {
	status: 'success',
	data: Data
}

type ErrorState = {
	status: 'error',
	error: string
}

type LoadingState<Data = unknown> = IdleState | LoadState | SuccessState<Data> | ErrorState

// 🐨 Create a function `createSuccess<Data>` that:
// - takes data of type Data
// - returns a LoadingState<Data> with status 'success'
function createSuccess<Data>(data: Data): LoadingState<Data> {
	const successState: SuccessState<Data> = {
		status: 'success',
		data
	}

	return successState;
}

// 🐨 Create a function `createError<Data>` that:
// - takes an error message string
// - returns a LoadingState<Data> with status 'error'
function createError(message: string): LoadingState {
	const errorState: ErrorState = {
		status: 'error',
		error: message
	}

	return errorState
}

const userState = createSuccess({ id: 1, name: 'Ada' })
console.log(userState)
const errorState = createError('Failed to load user')
console.log(errorState)

// 🐨 Export `createSuccess` and `createError`. Tests import these by name.
export { createSuccess, createError }
