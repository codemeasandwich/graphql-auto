# Args

Argument definitions specify what parameters each GraphQL operation accepts. Each args file exports an object mapping argument names to their GraphQL types.

## Structure

Each args file should export an object where:
- Keys are argument names
- Values are GraphQL type definitions

## Basic Argument Definition

```javascript
const {
  GraphQLID,
  GraphQLString
} = require('graphql');

module.exports = {
  id: { type: GraphQLID },
  name: { type: GraphQLString }
};
```

## Argument Naming Convention

Args files should be named to match the operation they're used for:
- `User.js` - Arguments for user-related operations
- `Post.js` - Arguments for post-related operations

The args are referenced in handlers via `Args.User`, `Args.Post`, etc.

## Supported GraphQL Types

- `GraphQLID` - ID scalar type
- `GraphQLString` - String scalar type
- `GraphQLInt` - Integer scalar type
- `GraphQLFloat` - Float scalar type
- `GraphQLBoolean` - Boolean scalar type
- `GraphQLInputObjectType` - Complex input objects
- `GraphQLList` - Arrays of types
- `GraphQLNonNull` - Required arguments

## Examples

### Simple Arguments

```javascript
// args/User.js
const {
  GraphQLID
} = require('graphql');

module.exports = {
  id: { type: GraphQLID }
};
```

### Multiple Arguments

```javascript
// args/Post.js
const {
  GraphQLID,
  GraphQLString
} = require('graphql');

module.exports = {
  userId: { type: GraphQLID },
  title: { type: GraphQLString },
  body: { type: GraphQLString }
};
```

### Required Arguments

Use `GraphQLNonNull` to make arguments required:

```javascript
const {
  GraphQLNonNull,
  GraphQLString,
  GraphQLID
} = require('graphql');

module.exports = {
  userId: { type: new GraphQLNonNull(GraphQLID) },
  title: { type: new GraphQLNonNull(GraphQLString) },
  body: { type: GraphQLString }  // Optional
};
```

### Complex Input Objects

For complex nested inputs, use `GraphQLInputObjectType`:

```javascript
const {
  GraphQLInputObjectType,
  GraphQLNonNull,
  GraphQLString,
  GraphQLID
} = require('graphql');

const PostInput = new GraphQLInputObjectType({
  name: 'PostInput',
  fields: {
    userId: { type: new GraphQLNonNull(GraphQLID) },
    title: { type: new GraphQLNonNull(GraphQLString) },
    body: { type: GraphQLString }
  }
});

module.exports = {
  input: { type: PostInput }
};
```

## Using Args in Handlers

Args are referenced in handler `genMeta` functions:

```javascript
module.exports.genMeta = (Types, Args, Middlewares) => ({
    type: Types.User,
    description: 'Find a user',
    args: Args.User,  // References args/User.js
    middleware: Middlewares.isAuthorized
});
```

The arguments are then available in the handler function:

```javascript
module.exports = function User({source, args, session, ast}) {
    const { id } = args;  // id comes from Args.User
    // Use id in your logic
    return findUser(id);
}
```

## Best Practices

1. **Naming**: Match args file names to operation names
2. **Type Safety**: Use appropriate GraphQL types
3. **Required vs Optional**: Use `GraphQLNonNull` for required args
4. **Reusability**: Share common argument patterns across operations
5. **Documentation**: Add descriptions for complex arguments

## Common Patterns

### ID Lookup

```javascript
// args/User.js
module.exports = {
  id: { type: GraphQLID }
};
```

### Filter Arguments

```javascript
// args/Post.js
module.exports = {
  userId: { type: GraphQLID },
  limit: { type: GraphQLInt },
  offset: { type: GraphQLInt }
};
```

### Create/Update Input

```javascript
// args/Post.js
module.exports = {
  userId: { type: GraphQLID },
  title: { type: GraphQLString },
  body: { type: GraphQLString }
};
```

