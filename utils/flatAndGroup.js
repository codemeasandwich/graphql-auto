const fs   = require('fs');
const path = require('path');

const separator = "|"

// Map CRUD operations to GraphQL operation types
const crudToOperation = {
  "create": "mutation",
  "read": "query",
  "update": "mutation",
  "delete": "mutation",
  "remove": "mutation"  // remove is alias for delete
};

function flat(object) {
  
  return Object.keys(object).reduce((all,key) => {
      const item = object[key]
      if ("object" === typeof item) {
        const group = flat(item)
        for(p in group){
          all[key+separator+p] = group[p]
        }
      } else {
        all[key] = item
      }
      return all
  },{})
} // END flat

module.exports = function group(object) {
  const handlers = flat(object)
  const topLevelGroups = { mutation: [], query: [], subscription: [] }
  for(let path in handlers){
    const elemets = path.split(separator)
    const topLevel = elemets.pop() // This is the CRUD folder name (create, read, update, delete)
    
    // Map CRUD to GraphQL operation type
    const operationType = crudToOperation[topLevel.toLowerCase()] || "mutation";
    
    topLevelGroups[operationType] = topLevelGroups[operationType] || []
    topLevelGroups[operationType].push([elemets.reverse(),handlers[path]])
  }
 // console.log(topLevelGroups)
  return topLevelGroups
} //END group
/*
var object = { post: 
    { comment: {
        create:{ mutation:()=>{} },
        remove:{ mutation:()=>{} }
      },
      mutation:()=>{},
      query:()=>{},
      remove: {
          mutation:()=>{}
        }
    },
   user: { query:()=>{} }
}*/