# Example GraphQL-Auto Application

This is a complete working example demonstrating how to use GraphQL-Auto to build a GraphQL API.

## Overview

This example creates a GraphQL API with:
- **Users**: Query users by ID
- **Posts**: Query posts and create new posts
- **Comments**: Create and remove comments on posts

## Running the Example

```bash
cd example
npm install
node index.js
```

The server will start on port 1337. Visit `http://localhost:1337/graphql` to access GraphiQL.

## API Structure

The API is organized in the `api/` directory:

```
api/
├── handlers/     # Query and mutation implementations
├── types/        # GraphQL type definitions
├── args/         # Argument definitions
└── middlewares/  # Middleware functions
```

## Example Queries

### Query a User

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

### Query Posts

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

### Queries
- `user(id: ID)`: Get a user by ID
- `posts`: Get all posts

### Mutations
- `post`: Create a new post
- `postRemove`: Remove a post
- `postCommentCreate`: Create a comment on a post
- `postCommentRemove`: Remove a comment from a post

## Data Source

The example uses `data.json` as a simple in-memory data store. In a real application, you would replace this with database calls.

## Middleware

The example includes two middleware functions:
- `isAuthorized`: Authorization middleware (currently returns true)
- `logReq`: Request logging middleware

See `api/middlewares/` for implementation details.
