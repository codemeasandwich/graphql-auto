# API Directory

This directory contains all the components that GraphQL-Auto uses to generate your GraphQL schema.

## Structure

```
api/
├── handlers/     # Query and mutation handlers
├── types/        # GraphQL type definitions
├── args/         # Argument definitions for operations
└── middlewares/  # Middleware functions
```

## How It Works

GraphQL-Auto scans this directory structure and automatically:

1. **Loads Types** from `types/` - Defines the shape of your GraphQL objects
2. **Loads Args** from `args/` - Defines what parameters operations accept
3. **Loads Handlers** from `handlers/` - Implements the business logic
4. **Loads Middlewares** from `middlewares/` - Provides cross-cutting concerns

The folder structure in `handlers/` determines the GraphQL operation names:
- `handlers/user/query.js` → `user` query
- `handlers/post/mutation.js` → `post` mutation
- `handlers/post/comment/create/mutation.js` → `postCommentCreate` mutation

## Naming Conventions

- **Handlers**: Must be named `query.js`, `mutation.js`, or `subscription.js`
- **Types**: Should match the type name (e.g., `User.js` for `User` type)
- **Args**: Should match the operation name (e.g., `User.js` for user query args)
- **Middlewares**: Any name, exported as an object in the main module

## See Also

- [Handlers README](./handlers/README.md) - Handler implementation details
- [Types README](./types/README.md) - Type definition details
- [Args README](./args/README.md) - Argument definition details
- [Middlewares README](./middlewares/README.md) - Middleware implementation details

