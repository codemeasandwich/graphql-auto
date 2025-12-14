'use strict';

const data = require('../../../data.json')

module.exports = function PostCommentDelete({source, args, session, ast}) {
     const { id } = args
     
     const commentIndex = data.comments.findIndex(comment => comment.id+"" === id)
     if (commentIndex === -1) {
         throw new Error('Comment not found')
     }
     
     const deletedComment = data.comments[commentIndex]
     data.comments.splice(commentIndex, 1)
     
     return Promise.resolve(deletedComment)
}

module.exports.genMeta = (Types, Args) => ({
    type: Types.Comment,
    description: 'Delete a comment from a post',
    args: Args.Post  
})

