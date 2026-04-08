// Composing Types from Building Blocks

// 🐨 Create primitive type aliases named `ID`, `Timestamp`, and `Email`.
type ID = string
type Timestamp = number
type Email = string

// 🐨 Create a `User` type that uses those primitives for:
// - id
// - createdAt
// - updatedAt
// - email
// and includes a `name` string field.
type User = {
    id: ID,
    createdAt: Timestamp,
    updatedAt: Timestamp,
    email: Email,
    name: string
}

// 🐨 Create a `Post` type that uses those primitives for:
// - id
// - createdAt
// - updatedAt
// - authorId
// and includes `title` and `content` string fields.
type Post = {
    id: ID,
    createdAt: Timestamp,
    updatedAt: Timestamp,
    authorId: ID,
    title: string,
    content: string
}

// 🐨 Create a `userSample` and a `postSample` value that match your types.
const userSample: User = {
    id: 'u1',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    email: 'alice@test.com',
    name: 'Alice',
}

const postSample: Post = {
    id: 'post-1',
    createdAt: 100_000,
    updatedAt: 100_000,
    authorId: 'user-1',
    title: 'Title Test',
    content: 'Content Test'
}

// 🐨 Export `userSample` and `postSample`. Tests will import these by name and
// verify the fields have the expected types.
export { userSample, postSample }
