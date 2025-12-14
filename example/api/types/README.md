# Types

Type definitions define the shape of your GraphQL objects. Each type file exports a GraphQL type definition object.

## Structure

Each type file should export an object with:
- `name`: The type name (lowercase, will be capitalized automatically)
- `fields`: Object defining the fields of the type

## Basic Type Definition

```javascript
const {
  GraphQLID,
  GraphQLString,
  GraphQLObjectType
} = require('graphql');

module.exports = {
  name: 'user',
  fields: {
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    username: { type: GraphQLString },
    email: { type: GraphQLString },
    phone: { type: GraphQLString },
    website: { type: GraphQLString }
  }
};
```

## Supported GraphQL Types

- `GraphQLID` - ID scalar type
- `GraphQLString` - String scalar type
- `GraphQLInt` - Integer scalar type
- `GraphQLFloat` - Float scalar type
- `GraphQLBoolean` - Boolean scalar type
- `GraphQLObjectType` - Reference to another object type
- `GraphQLList` - Array of types
- `GraphQLNonNull` - Required field

## Nested Types

You can reference other types by importing them:

```javascript
const {
  GraphQLID,
  GraphQLString,
  GraphQLObjectType
} = require('graphql');

const Comment = new GraphQLObjectType(require('./Comment'));

module.exports = {
  name: 'post',
  fields: {
    id: { type: GraphQLID },
    title: { type: GraphQLString },
    body: { type: GraphQLString },
    comments: { type: new GraphQLList(Comment) }
  }
};
```

## Examples

### User Type

```javascript
// types/User.js
const {
  GraphQLID,
  GraphQLString,
  GraphQLObjectType
} = require('graphql');

module.exports = {
  name: 'user',
  fields: {
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    username: { type: GraphQLString },
    email: { type: GraphQLString },
    phone: { type: GraphQLString },
    website: { type: GraphQLString }
  }
};
```

### Post Type

```javascript
// types/Post.js
const {
  GraphQLID,
  GraphQLString,
  GraphQLObjectType
} = require('graphql');

const Comment = new GraphQLObjectType(require('./Comment'));

module.exports = {
  name: 'post',
  fields: {
    userId: { type: GraphQLID },
    id: { type: GraphQLID },
    title: { type: GraphQLString },
    body: { type: GraphQLString }
    // comments: { type: new GraphQLList(Comment) }
  }
};
```

### Comment Type

```javascript
// types/Comment.js
const {
  GraphQLID,
  GraphQLString
} = require('graphql');

module.exports = {
  name: 'comment',
  fields: {
    postId: { type: GraphQLID },
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    email: { type: GraphQLString },
    body: { type: GraphQLString }
  }
};
```

## Required Fields

Use `GraphQLNonNull` to make fields required:

```javascript
const {
  GraphQLNonNull,
  GraphQLString
} = require('graphql');

module.exports = {
  name: 'user',
  fields: {
    id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    email: { type: GraphQLString }  // Optional
  }
};
```

## Type Naming

- The `name` field should be lowercase (e.g., `'user'`, `'post'`)
- GraphQL-Auto will capitalize it automatically when creating the type
- The filename should match the type name (e.g., `User.js` for `user` type)

## Best Practices

1. **Consistency**: Keep field names consistent with your data model
2. **Documentation**: Add descriptions to complex types
3. **Reusability**: Create reusable types for common patterns
4. **Type Safety**: Use appropriate GraphQL types for your data
5. **Nullability**: Explicitly mark required vs optional fields

