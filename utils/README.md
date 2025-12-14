# Utils

Utility functions used by GraphQL-Auto for loading and organizing API components.

## Files

### `deepRequire.js`

Recursively loads all JavaScript files from a directory structure and returns them as a nested object that mirrors the folder hierarchy.

**Usage:**
```javascript
const deepRequire = require('./utils/deepRequire');

// Loads all files from a directory
const modules = deepRequire('/path/to/directory');

// For handlers, only loads query.js, mutation.js, and subscription.js files
const handlers = deepRequire('/path/to/handlers', true);
```

**Parameters:**
- `currentPath`: The directory path to load from
- `onlyRequireHandlers`: If `true`, only loads files named `mutation.js`, `query.js`, or `subscription.js`

**Returns:** An object mirroring the directory structure with loaded modules.

**Example:**
```
handlers/
  user/
    query.js
  post/
    mutation.js
    comment/
      create/
        mutation.js
```

Results in:
```javascript
{
  user: {
    query: <module>
  },
  post: {
    mutation: <module>,
    comment: {
      create: {
        mutation: <module>
      }
    }
  }
}
```

### `flatAndGroup.js`

Flattens a nested object structure and groups handlers by operation type (mutation, query, subscription).

**Usage:**
```javascript
const flatAndGroup = require('./utils/flatAndGroup');

const nestedHandlers = {
  user: { query: handler1 },
  post: { 
    mutation: handler2,
    comment: { create: { mutation: handler3 } }
  }
};

const grouped = flatAndGroup(nestedHandlers);
// Returns: {
//   query: [[['user'], handler1]],
//   mutation: [[['post'], handler2], [['post', 'comment', 'create'], handler3]]
// }
```

**How it works:**
1. Flattens the nested object using a pipe (`|`) separator
2. Groups handlers by their operation type (the last key: `query`, `mutation`, or `subscription`)
3. Returns an object with `mutation`, `query`, and `subscription` arrays
4. Each array contains tuples of `[pathArray, handler]` where `pathArray` represents the folder path

**Returns:** An object with `mutation`, `query`, and `subscription` properties, each containing arrays of `[pathArray, handler]` tuples.

**Example Output:**
```javascript
{
  query: [
    [['user'], userQueryHandler]
  ],
  mutation: [
    [['post'], postMutationHandler],
    [['post', 'comment', 'create'], createCommentHandler]
  ]
}
```

These utilities work together to automatically discover and organize your GraphQL handlers based on your folder structure.

