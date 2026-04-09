// Combining Types with Intersection

// 🐨 Create base types named `WithId`, `WithTimestamps`, and `WithAuthor`.
// Use these properties:
// - WithId: id
// - WithTimestamps: createdAt, updatedAt
// - WithAuthor: authorId, authorName
type WithId = { id: string }
type WithTimestamps = { createdAt: Date, updatedAt: Date }
type WithAuthor = { authorId: string, authorName: string }

// 🐨 Create a User type by combining WithId and WithTimestamps
// plus name and email properties
type User = WithId & WithTimestamps & { name: string; email: string }

// 🐨 Create a Post type by combining WithId, WithTimestamps, and WithAuthor
// plus title and content properties
type Post = WithId & WithTimestamps & WithAuthor & { title: string; content: string }

// 🐨 Create a Comment type by combining WithId, WithTimestamps, and WithAuthor
// plus text and postId properties
type Comment = WithId & WithTimestamps & WithAuthor & { text: string; postId: string }

// 🐨 Create sample `user`, `post`, and `comment` values that match your types.
// 🐨 Export `user`, `post`, and `comment`. Tests import these by name and check
// their shapes.
const user: User = {
	id: "user-1",
	createdAt: new Date('2024-04-09'),
	updatedAt: new Date(),
	name: "Alice",
	email: "alice@test.com"
}

const post: Post = {
	id: "post-1",
	createdAt: new Date('2024-04-09'),
	updatedAt: new Date(),
	authorId: user.id,
	authorName: user.name,
	title: "My post",
	content: "abba"
}

const comment: Comment = {
	id: "comment-1",
	createdAt: new Date('2024-04-09'),
	updatedAt: new Date(),
	authorId: user.id,
	authorName: user.name,
	text: "Post updated",
	postId: post.id
}

export { user, post, comment }
