# Handlers

Handlers implement the business logic for your GraphQL operations. Files are named after CRUD actions (create, read, update, delete) and automatically map to GraphQL queries and mutations.

## CRUD File Naming

Handler files are named after CRUD actions:

- **`create.js`** → Maps to GraphQL **mutation**
- **`read.js`** → Maps to GraphQL **query**
- **`update.js`** → Maps to GraphQL **mutation**
- **`delete.js`** → Maps to GraphQL **mutation**
- **`remove.js`** → Maps to GraphQL **mutation** (alias for delete)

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

The folder structure and CRUD file names map to GraphQL operation names:

```
handlers/
├── user/
│   └── read.js              → user query
├── post/
│   ├── read.js              → posts query (if plural: true)
│   ├── create.js            → post mutation
│   ├── update.js            → postUpdate mutation
│   ├── delete.js            → postDelete mutation
│   └── comment/
│       ├── create.js        → postCommentCreate mutation
│       └── delete.js        → postCommentDelete mutation
```

## Examples

### Read Handler (Query)

```javascript
// handlers/user/read.js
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

### List Read Handler (Query)

```javascript
// handlers/post/read.js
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

### Create Handler (Mutation)

```javascript
// handlers/post/create.js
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

### Update Handler (Mutation)

```javascript
// handlers/post/update.js
const data = require('../../../data.json');

module.exports = function PostUpdate({source, args, session, ast}) {
    const { id, title, body } = args;
    const post = data.posts.find(p => p.id === id);
    if (!post) throw new Error('Post not found');
    
    if (title) post.title = title;
    if (body) post.body = body;
    
    return Promise.resolve(post);
}

module.exports.genMeta = (Types, Args) => ({
    type: Types.Post,
    description: 'Update a Post',
    args: Args.Post
});
```

### Delete Handler (Mutation)

```javascript
// handlers/post/delete.js
const data = require('../../../data.json');

module.exports = function PostDelete({source, args, session, ast}) {
    const { id } = args;
    const postIndex = data.posts.findIndex(p => p.id === id);
    if (postIndex === -1) throw new Error('Post not found');
    
    const deletedPost = data.posts[postIndex];
    data.posts.splice(postIndex, 1);
    return Promise.resolve(deletedPost);
}

module.exports.genMeta = (Types, Args) => ({
    type: Types.Post,
    description: 'Delete a Post',
    args: Args.Post
});
```

## Best Practices

1. **Return Promises**: Handlers can return values or Promises
2. **Error Handling**: Throw errors for invalid operations
3. **Type Safety**: Ensure return values match the declared type
4. **Middleware**: Use middleware for cross-cutting concerns (auth, logging)
5. **Descriptions**: Always provide helpful descriptions
6. **CRUD Consistency**: Use consistent CRUD file names throughout your API
