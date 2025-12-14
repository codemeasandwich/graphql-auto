# Middlewares

Middleware functions provide cross-cutting concerns like authentication, logging, validation, and error handling. They execute before your handler functions.

## Structure

Each middleware file should export a function that:
1. Receives `argsToPass` object and a `next` callback
2. Performs middleware logic (auth, logging, etc.)
3. Calls `next()` to continue to the next middleware or handler

## Middleware Function Signature

```javascript
module.exports = function middlewareName({source, args, session, ast}, next) {
    // Your middleware logic here
    // Call next() to continue
    next(result);
}
```

### Parameters

- `argsToPass`: Object containing:
  - `source`: Parent object (for nested queries)
  - `args`: Operation arguments
  - `session`: Session/context data
  - `ast`: GraphQL AST
- `next`: Callback function to continue execution

### Next Function

The `next` function:
- Accepts an optional result value
- Continues to the next middleware or handler
- Can be called synchronously or asynchronously

## Synchronous Middleware

```javascript
module.exports = function logReq({source, args, session, ast}, next) {
    console.log('Request:', args);
    next(true);  // Continue execution
}
```

## Asynchronous Middleware

```javascript
module.exports = function isAuthorized({source, args, session, ast}, next) {
    // Async operation
    return checkAuth(session)
        .then(isValid => {
            if (isValid) {
                next(true);
            } else {
                throw new Error('Unauthorized');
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
module.exports = function logReq({source, args, session, ast}, next) {
    console.log('Request received:', {
        args,
        timestamp: new Date().toISOString()
    });
    next(true);
}
```

### Authorization Middleware

```javascript
// middlewares/isAuthorized.js
module.exports = function isAuthorized({source, args, session, ast}, next) {
    // Check if user is authenticated
    if (!session || !session.userId) {
        return Promise.reject(new Error('Unauthorized'));
    }
    
    // User is authorized, continue
    return Promise.resolve(true).then(() => next(true));
}
```

### Validation Middleware

```javascript
// middlewares/validateArgs.js
module.exports = function validateArgs({source, args, session, ast}, next) {
    // Validate required arguments
    if (!args.id) {
        throw new Error('ID is required');
    }
    
    // Validation passed
    next(true);
}
```

### Rate Limiting Middleware

```javascript
// middlewares/rateLimit.js
const rateLimitMap = new Map();

module.exports = function rateLimit({source, args, session, ast}, next) {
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
    
    next(true);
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
2. Middleware 1 executes → calls `next()`
3. Middleware 2 executes → calls `next()`
4. ... (more middlewares)
5. Handler executes → returns result

If any middleware throws an error or rejects, execution stops and the error is returned.

## Best Practices

1. **Single Responsibility**: Each middleware should do one thing
2. **Error Handling**: Throw errors for invalid conditions
3. **Async Support**: Return Promises for async operations
4. **Performance**: Keep middleware lightweight
5. **Reusability**: Make middlewares generic and reusable
6. **Order Matters**: Place critical middlewares (like auth) first

## Common Use Cases

- **Authentication**: Verify user identity
- **Authorization**: Check user permissions
- **Logging**: Log requests and responses
- **Validation**: Validate input arguments
- **Rate Limiting**: Prevent abuse
- **Caching**: Cache responses
- **Error Handling**: Centralized error processing
- **Metrics**: Collect performance metrics

