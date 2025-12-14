'use strict';

const data = require('../../../data.json')

module.exports = function Post({source, args, session, ast}) {
     
     const { userId, title, body } = args
     
     const newPost = { userId, title, body, id:data.posts.length + 1 }
     
     data.posts.push(newPost)
     
     return Promise.resolve(newPost)
}

module.exports.genMeta = (Types, Args) => ({
    type: Types.Post,
    description: 'Create a Post',
    args: Args.Post  
})

