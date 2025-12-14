# Handlers

Handlers implement the business logic for your GraphQL operations. The folder structure determines the operation names in your GraphQL schema.

## Structure

Each handler file must export:
1. **Default export**: The handler function
2. **`genMeta` export**: Metadata function that defines GraphQL operation details

## Handler Function

The handler function receives an object with:
- `source`: The parent object (for nested queries)
- `args`: Arguments passed to the operation
- `session`: Session/context data
- `ast`: GraphQL AST (Abstract Syntax Tree)

```javascript
module.exports = function User({source, args, session, ast}) {
    const { id } = args;
    // Your business logic here
    return userData;
}
```

## genMeta Function

The `genMeta` function defines the GraphQL operation metadata:

```javascript
module.exports.genMeta = (Types, Args, Middlewares) => ({
    type: Types.User,                    // Return type
    description: 'Find a user',          // Operation description
    args: Args.User,                     // Arguments definition
    middleware: Middlewares.isAuthorized, // Optional middleware
    plural: true                         // Optional: pluralize operation name
});
```

### genMeta Parameters

- `Types`: Object containing all GraphQL types
- `Args`: Object containing all argument definitions
- `Middlewares`: Object containing all middleware functions

### genMeta Return Options

- `type`: GraphQL type (or `GraphQLList` for arrays)
- `description`: String description of the operation
- `args`: Arguments definition object
- `middleware`: Single middleware function or array of middleware functions
- `plural`: 
  - `true` - Adds 's' to operation name (e.g., `user` → `users`)
  - `string` - Custom plural suffix
  - `function` - Custom pluralization function

## Operation Naming

The folder structure maps to GraphQL operation names:

```
handlers/
├── user/
│   └── query.js          → user query
├── post/
│   ├── query.js          → posts query (if plural: true)
│   ├── mutation.js       → post mutation
│   ├── remove/
│   │   └── mutation.js   → postRemove mutation
│   └── comment/
│       ├── create/
│       │   └── mutation.js → postCommentCreate mutation
│       └── remove/
│           └── mutation.js → postCommentRemove mutation
```

## Examples

### Simple Query Handler

```javascript
// handlers/user/query.js
const data = require('../../../data.json');

module.exports = function User({source, args, session, ast}) {
    const { id } = args;
    return data.users.find(user => user.id === id);
}

module.exports.genMeta = (Types, Args, Middlewares) => ({
    type: Types.User,
    description: 'Find a user',
    args: Args.User,
    middleware: Middlewares.isAuthorized
});
```

### List Query Handler

```javascript
// handlers/post/query.js
const { GraphQLList } = require('graphql');

module.exports = function Posts({source, args, session, ast}) {
    return data.posts;
}

module.exports.genMeta = (Types, Args, Middlewares) => ({
    type: new GraphQLList(Types.Post),
    description: 'Find posts',
    args: Args.Post,
    middleware: Middlewares.logReq,
    plural: true  // Makes it "posts" instead of "post"
});
```

### Mutation Handler

```javascript
// handlers/post/mutation.js
const data = require('../../../data.json');

module.exports = function Post({source, args, session, ast}) {
    const { userId, title, body } = args;
    const newPost = { userId, title, body, id: data.posts.length + 1 };
    data.posts.push(newPost);
    return Promise.resolve(newPost);
}

module.exports.genMeta = (Types, Args) => ({
    type: Types.Post,
    description: 'Create a Post',
    args: Args.Post
});
```

## Best Practices

1. **Return Promises**: Handlers can return values or Promises
2. **Error Handling**: Throw errors for invalid operations
3. **Type Safety**: Ensure return values match the declared type
4. **Middleware**: Use middleware for cross-cutting concerns (auth, logging)
5. **Descriptions**: Always provide helpful descriptions

