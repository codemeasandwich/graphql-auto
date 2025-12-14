'use strict';

const data = require('../../../data.json')

module.exports = function PostCommentCreate({source, args, session, ast}) {
     const { postId, name, email, body } = args
     
     const newComment = { 
         postId, 
         name, 
         email, 
         body, 
         id: data.comments.length + 1 
     }
     
     data.comments.push(newComment)
     
     return Promise.resolve(newComment)
}

module.exports.genMeta = (Types, Args) => ({
    type: Types.Comment,
    description: 'Create a comment on a post',
    args: Args.Post  
})

