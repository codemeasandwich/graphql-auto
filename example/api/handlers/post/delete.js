'use strict';

const data = require('../../../data.json')

module.exports = function PostDelete({source, args, session, ast}) {
     const { id } = args
     
     const postIndex = data.posts.findIndex(post => post.id+"" === id)
     if (postIndex === -1) {
         throw new Error('Post not found')
     }
     
     const deletedPost = data.posts[postIndex]
     data.posts.splice(postIndex, 1)
     
     return Promise.resolve(deletedPost)
}

module.exports.genMeta = (Types, Args) => ({
    type: Types.Post,
    description: 'Delete a Post',
    args: Args.Post  
})

