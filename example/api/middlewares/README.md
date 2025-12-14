# Middlewares

Middleware functions provide cross-cutting concerns like authentication, logging, validation, and error handling. They execute before your handler functions.

## Structure

Each middleware file should export a function that:
1. Receives `{source, args, session, ast}` object
2. Performs middleware logic (auth, logging, etc.)
3. Returns `true` on success, or throws/returns an error on failure

## Middleware Function Signature

```javascript
module.exports = function middlewareName({source, args, session, ast}) {
    // Your middleware logic here
    // Return true to continue, throw/return error to stop
    return true;
}
```

### Parameters

- `{source, args, session, ast}`: Object containing:
  - `source`: Parent object (for nested queries)
  - `args`: Operation arguments
  - `session`: Session/context data
  - `ast`: GraphQL AST

### Return Values

The middleware function must:
- Return `true` (or `Promise<true>`) to continue execution
- Throw an error or return an error (or `Promise<error>`) to stop execution

## Synchronous Middleware

```javascript
module.exports = function logReq({source, args, session, ast}) {
    console.log('Request:', args);
    return true;  // Continue execution
}
```

## Asynchronous Middleware

```javascript
module.exports = function isAuthorized({source, args, session, ast}) {
    // Async operation
    return checkAuth(session)
        .then(isValid => {
            if (isValid) {
                return true;  // Continue execution
            } else {
                throw new Error('Unauthorized');  // Stop execution
            }
        });
}
```

## Middleware Chaining

Middlewares are executed in order. You can chain multiple middlewares:

```javascript
// In handler genMeta
module.exports.genMeta = (Types, Args, Middlewares) => ({
    type: Types.User,
    description: 'Find a user',
    args: Args.User,
    middleware: [
        Middlewares.logReq,
        Middlewares.isAuthorized,
        Middlewares.validateArgs
    ]
});
```

## Examples

### Logging Middleware

```javascript
// middlewares/logReq.js
module.exports = function logReq({source, args, session, ast}) {
    console.log('Request received:', {
        args,
        timestamp: new Date().toISOString()
    });
    return true;  // Continue execution
}
```

### Authorization Middleware

```javascript
// middlewares/isAuthorized.js
module.exports = function isAuthorized({source, args, session, ast}) {
    // Check if user is authenticated
    if (!session || !session.userId) {
        throw new Error('Unauthorized');
    }
    
    // User is authorized, continue
    return true;
}
```

### Async Authorization Middleware

```javascript
// middlewares/isAuthorized.js
module.exports = function isAuthorized({source, args, session, ast}) {
    // Async auth check
    return checkAuthToken(session.token)
        .then(isValid => {
            if (!isValid) {
                throw new Error('Unauthorized');
            }
            return true;  // Continue execution
        });
}
```

### Validation Middleware

```javascript
// middlewares/validateArgs.js
module.exports = function validateArgs({source, args, session, ast}) {
    // Validate required arguments
    if (!args.id) {
        throw new Error('ID is required');
    }
    
    // Validation passed
    return true;
}
```

### Rate Limiting Middleware

```javascript
// middlewares/rateLimit.js
const rateLimitMap = new Map();

module.exports = function rateLimit({source, args, session, ast}) {
    const userId = session?.userId || 'anonymous';
    const now = Date.now();
    const windowMs = 60000; // 1 minute
    const maxRequests = 100;
    
    const userRequests = rateLimitMap.get(userId) || [];
    const recentRequests = userRequests.filter(time => now - time < windowMs);
    
    if (recentRequests.length >= maxRequests) {
        throw new Error('Rate limit exceeded');
    }
    
    recentRequests.push(now);
    rateLimitMap.set(userId, recentRequests);
    
    return true;  // Continue execution
}
```

## Using Middleware in Handlers

### Single Middleware

```javascript
module.exports.genMeta = (Types, Args, Middlewares) => ({
    type: Types.User,
    description: 'Find a user',
    args: Args.User,
    middleware: Middlewares.isAuthorized
});
```

### Multiple Middlewares

```javascript
module.exports.genMeta = (Types, Args, Middlewares) => ({
    type: Types.User,
    description: 'Find a user',
    args: Args.User,
    middleware: [
        Middlewares.logReq,
        Middlewares.isAuthorized,
        Middlewares.validateArgs
    ]
});
```

## Middleware Execution Flow

1. Request comes in
2. Middleware 1 executes → returns `true` or throws error
3. If `true`, Middleware 2 executes → returns `true` or throws error
4. ... (more middlewares)
5. If all middlewares return `true`, Handler executes → returns result

If any middleware throws an error or returns a non-true value, execution stops and the error is returned.

## Return Value Rules

- **Return `true`**: Execution continues to next middleware or handler
- **Return `Promise<true>`**: Execution continues after promise resolves
- **Throw Error**: Execution stops, error is returned
- **Return Error**: Execution stops, error is returned
- **Return `Promise<error>`**: Execution stops after promise resolves/rejects

## Best Practices

1. **Single Responsibility**: Each middleware should do one thing
2. **Error Handling**: Throw errors for invalid conditions
3. **Async Support**: Return Promises for async operations
4. **Performance**: Keep middleware lightweight
5. **Reusability**: Make middlewares generic and reusable
6. **Order Matters**: Place critical middlewares (like auth) first
7. **Consistent Returns**: Always return `true` on success, never return other truthy values

## Common Use Cases

- **Authentication**: Verify user identity
- **Authorization**: Check user permissions
- **Logging**: Log requests and responses
- **Validation**: Validate input arguments
- **Rate Limiting**: Prevent abuse
- **Caching**: Cache responses
- **Error Handling**: Centralized error processing
- **Metrics**: Collect performance metrics
