# API Directory

This directory contains all the components that GraphQL-Auto uses to generate your GraphQL schema.

## Structure

```
api/
├── handlers/     # CRUD handlers (create.js, read.js, update.js, delete.js files)
├── types/        # GraphQL type definitions
├── args/         # Argument definitions for operations
└── middlewares/  # Middleware functions
```

## How It Works

GraphQL-Auto scans this directory structure and automatically:

1. **Loads Types** from `types/` - Defines the shape of your GraphQL objects
2. **Loads Args** from `args/` - Defines what parameters operations accept
3. **Loads Handlers** from `handlers/` - Implements the business logic using CRUD-named files
4. **Loads Middlewares** from `middlewares/` - Provides cross-cutting concerns

## CRUD File Mapping

The files in `handlers/` are named after CRUD actions that map to GraphQL operations:

- `handlers/user/read.js` → `user` query
- `handlers/post/create.js` → `post` mutation
- `handlers/post/update.js` → `postUpdate` mutation
- `handlers/post/delete.js` → `postDelete` mutation
- `handlers/post/comment/create.js` → `postCommentCreate` mutation

### CRUD to GraphQL Mapping

- **`create.js`** → GraphQL **mutation**
- **`read.js`** → GraphQL **query**
- **`update.js`** → GraphQL **mutation**
- **`delete.js`** → GraphQL **mutation**
- **`remove.js`** → GraphQL **mutation** (alias for delete)

## Naming Conventions

- **Handlers**: Files named after CRUD actions (`create.js`, `read.js`, `update.js`, `delete.js`)
- **Types**: Should match the type name (e.g., `User.js` for `User` type)
- **Args**: Should match the operation name (e.g., `User.js` for user query args)
- **Middlewares**: Any name, exported as an object in the main module

## See Also

- [Handlers README](./handlers/README.md) - Handler implementation details with CRUD file naming
- [Types README](./types/README.md) - Type definition details
- [Args README](./args/README.md) - Argument definition details
- [Middlewares README](./middlewares/README.md) - Middleware implementation details
