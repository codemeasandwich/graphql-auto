# GraphQL-Auto

A convention-based GraphQL schema generator that automatically builds GraphQL schemas from a CRUD file structure. This library eliminates the need for manual schema definitions by reading your handlers, types, arguments, and middlewares from organized directories.

## Overview

GraphQL-Auto automatically generates a complete GraphQL schema by scanning your API directory structure. It uses CRUD (Create, Read, Update, Delete) file naming that maps directly to GraphQL queries and mutations.

## Installation

```bash
npm install graphql-auto
```

## Quick Start

```javascript
const graphQlAuto = require('graphql-auto');
const path = require('path');

// Point to your API directory
const schema = graphQlAuto(path.join(__dirname, '/api'));

// Use with express-graphql
const { graphqlHTTP } = require('express-graphql');
app.use('/graphql', graphqlHTTP({ schema, graphiql: true }));
```

## Directory Structure

GraphQL-Auto expects the following directory structure:

```
api/
├── handlers/     # CRUD handlers (create.js, read.js, update.js, delete.js files)
├── types/        # GraphQL type definitions
├── args/         # Argument definitions for queries/mutations
└── middlewares/  # Middleware functions
```

## CRUD File Mapping

Handler files are named after CRUD actions that automatically map to GraphQL operations:

- **`create.js`** → GraphQL **mutation**
- **`read.js`** → GraphQL **query**
- **`update.js`** → GraphQL **mutation**
- **`delete.js`** → GraphQL **mutation**
- **`remove.js`** → GraphQL **mutation** (alias for delete)

### Example Structure

```
handlers/
├── user/
│   └── read.js              → user query
├── post/
│   ├── read.js              → posts query
│   ├── create.js            → post mutation
│   ├── update.js            → postUpdate mutation
│   └── delete.js            → postDelete mutation
```

## How It Works

1. **Handlers**: Files named `create.js`, `read.js`, `update.js`, `delete.js` in the handlers directory become GraphQL operations. The folder structure determines the operation name (e.g., `handlers/user/read.js` → `user` query).

2. **Types**: Type definitions in the `types/` directory define the shape of your GraphQL objects.

3. **Args**: Argument definitions in the `args/` directory specify what parameters each operation accepts.

4. **Middlewares**: Middleware functions can be applied to handlers for authentication, logging, etc.

## Handler Structure

Each handler file should export:
- A default function that handles the operation
- A `genMeta` function that defines the GraphQL metadata

Example:

```javascript
// handlers/user/read.js
module.exports = function User({source, args, session, ast}) {
    // Your handler logic
    return userData;
}

module.exports.genMeta = (Types, Args, Middlewares) => ({
    type: Types.User,
    description: 'Find a user',
    args: Args.User,
    middleware: Middlewares.isAuthorized
});
```

## Features

- **CRUD-based**: Files named after CRUD actions (create, read, update, delete)
- **Automatic mapping**: CRUD files automatically map to GraphQL queries and mutations
- **Convention-based**: Folder structure maps directly to GraphQL operations
- **Automatic schema generation**: No manual schema definitions needed
- **Middleware support**: Chain middleware functions for authentication, logging, etc.
- **Nested operations**: Support for nested operations like `postCommentCreate`
- **Type safety**: Full GraphQL type system support

## API

### `graphQlAuto(pathToApi, transformer?)`

- `pathToApi`: String path to API directory or object with `handlers`, `types`, `args`, `middlewares` paths
- `transformer`: Optional function to transform type definitions

Returns a GraphQL schema object.

## Example

See the `example/` directory for a complete working example.

## License

ISC
