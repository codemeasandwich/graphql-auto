'use strict';

module.exports = function ({source, args, session, ast}) {
    console.log("logReq.js", { args, timestamp: new Date().toISOString() });
    return true;
}

