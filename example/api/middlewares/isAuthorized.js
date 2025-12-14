'use strict';

module.exports = function ({source, args, session, ast}) {
    // Check if user is authenticated
    if (!session || !session.userId) {
        throw new Error('Unauthorized');
    }
    
    // User is authorized
    return true;
}

