# Example GraphQL-Auto Application

This is a complete working example demonstrating how to use GraphQL-Auto to build a GraphQL API using CRUD file naming.

## Overview

This example creates a GraphQL API with:
- **Users**: Read users by ID
- **Posts**: Read posts, create new posts, and delete posts
- **Comments**: Create and delete comments on posts

## Running the Example

```bash
cd example
npm install
node index.js
```

The server will start on port 1337. Visit `http://localhost:1337/graphql` to access GraphiQL.

## API Structure

The API is organized in the `api/` directory using CRUD file naming:

```
api/
├── handlers/     # CRUD handlers (create.js, read.js, update.js, delete.js files)
├── types/        # GraphQL type definitions
├── args/         # Argument definitions
└── middlewares/  # Middleware functions
```

## CRUD File Structure

Handler files are named after CRUD actions that map to GraphQL operations:

- `read.js` → GraphQL query
- `create.js` → GraphQL mutation
- `update.js` → GraphQL mutation
- `delete.js` → GraphQL mutation

Example:
```
handlers/
├── user/
│   └── read.js
├── post/
│   ├── read.js
│   ├── create.js
│   └── delete.js
```

## Example Queries

### Read a User

```javascript
fetch('/graphql', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  body: JSON.stringify({
    query: 'query($id: ID) { user(id: $id) { name, username, email } }',
    variables: { id: "1" }
  })
})
.then(r => r.json())
.then(data => console.log('data returned:', data));
```

### Read Posts

```javascript
fetch('/graphql', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  body: JSON.stringify({
    query: '{ posts { id, title, body } }'
  })
})
.then(r => r.json())
.then(data => console.log('data returned:', data));
```

### Create a Post

```javascript
const input = { userId: "1", title: "My New Post", body: "Post content here" };

fetch('/graphql', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  body: JSON.stringify({
    query: `mutation Post($input: PostInput) {
      post(input: $input) {
        id
        title
      }
    }`,
    variables: { input }
  })
})
.then(r => r.json())
.then(data => console.log('data returned:', data));
```

## Available Operations

### Queries (from `read.js` files)
- `user(id: ID)`: Get a user by ID
- `posts`: Get all posts

### Mutations (from `create.js`, `update.js`, `delete.js` files)
- `post`: Create a new post (from `post/create.js`)
- `postDelete`: Delete a post (from `post/delete.js`)
- `postCommentCreate`: Create a comment on a post (from `post/comment/create.js`)
- `postCommentDelete`: Delete a comment from a post (from `post/comment/delete.js`)

## Data Source

The example uses `data.json` as a simple in-memory data store. In a real application, you would replace this with database calls.

## Middleware

The example includes two middleware functions:
- `isAuthorized`: Authorization middleware (currently returns true)
- `logReq`: Request logging middleware

See `api/middlewares/` for implementation details.
