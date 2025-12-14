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

// For handlers, only loads files named after CRUD actions (create.js, read.js, update.js, delete.js)
const handlers = deepRequire('/path/to/handlers', true);
```

**Parameters:**
- `currentPath`: The directory path to load from
- `onlyRequireHandlers`: If `true`, only loads files named after CRUD actions (`create.js`, `read.js`, `update.js`, `delete.js`, `remove.js`)

**Returns:** An object mirroring the directory structure with loaded modules.

**CRUD File Structure:**
When `onlyRequireHandlers` is `true`, the function looks for files named after CRUD actions:
- `create.js`
- `read.js`
- `update.js`
- `delete.js`
- `remove.js` (alias for delete)

**Example:**
```
handlers/
  user/
    read.js
  post/
    create.js
    read.js
    update.js
    delete.js
    comment/
      create.js
      delete.js
```

Results in:
```javascript
{
  user: {
    read: <module>
  },
  post: {
    create: <module>,
    read: <module>,
    update: <module>,
    delete: <module>,
    comment: {
      create: <module>,
      delete: <module>
    }
  }
}
```

### `flatAndGroup.js`

Flattens a nested object structure and groups handlers by GraphQL operation type (mutation, query, subscription) based on CRUD file names.

**Usage:**
```javascript
const flatAndGroup = require('./utils/flatAndGroup');

const nestedHandlers = {
  user: { read: handler1 },
  post: { 
    create: handler2,
    read: handler3,
    comment: { create: handler4 }
  }
};

const grouped = flatAndGroup(nestedHandlers);
// Returns: {
//   query: [[['user'], handler1], [['post'], handler3]],
//   mutation: [[['post'], handler2], [['post', 'comment', 'create'], handler4]]
// }
```

**CRUD to GraphQL Operation Mapping:**
- `create` → `mutation`
- `read` → `query`
- `update` → `mutation`
- `delete` → `mutation`
- `remove` → `mutation` (alias for delete)

**How it works:**
1. Flattens the nested object using a pipe (`|`) separator
2. Maps CRUD file names to GraphQL operation types
3. Groups handlers by their operation type (query or mutation)
4. Returns an object with `mutation`, `query`, and `subscription` arrays
5. Each array contains tuples of `[pathArray, handler]` where `pathArray` represents the folder path

**Returns:** An object with `mutation`, `query`, and `subscription` properties, each containing arrays of `[pathArray, handler]` tuples.

**Example Output:**
```javascript
{
  query: [
    [['user'], userReadHandler]
  ],
  mutation: [
    [['post'], postCreateHandler],
    [['post'], postUpdateHandler],
    [['post'], postDeleteHandler],
    [['post', 'comment', 'create'], createCommentHandler]
  ]
}
```

These utilities work together to automatically discover and organize your GraphQL handlers based on CRUD file naming.
