# GraphQL-Auto

A convention-based GraphQL schema generator that automatically builds GraphQL schemas from a folder structure. This library eliminates the need for manual schema definitions by reading your handlers, types, arguments, and middlewares from organized directories.

## Overview

GraphQL-Auto automatically generates a complete GraphQL schema by scanning your API directory structure. It maps folder hierarchies to GraphQL operations, making it easy to organize and maintain your GraphQL API.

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
├── handlers/     # Query and mutation handlers
├── types/        # GraphQL type definitions
├── args/         # Argument definitions for queries/mutations
└── middlewares/  # Middleware functions
```

## How It Works

1. **Handlers**: Files named `query.js` or `mutation.js` in the handlers directory become GraphQL operations. The folder structure determines the operation name (e.g., `handlers/user/query.js` → `user` query).

2. **Types**: Type definitions in the `types/` directory define the shape of your GraphQL objects.

3. **Args**: Argument definitions in the `args/` directory specify what parameters each operation accepts.

4. **Middlewares**: Middleware functions can be applied to handlers for authentication, logging, etc.

## Handler Structure

Each handler file should export:
- A default function that handles the operation
- A `genMeta` function that defines the GraphQL metadata

Example:

```javascript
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

