const fs   = require('fs');
const path = require('path');

// CRUD file names that map to GraphQL operations
const crudFileNames = ["create", "read", "update", "delete", "remove"]; // remove is alias for delete

module.exports = function loadDir(currentPath,onlyRequireHandlers) {
  const filesToReturn = {};
  // Resolve to absolute path
  const absPath = path.resolve(currentPath);
  const files = fs.readdirSync(absPath);
  for (let fileName of files) {
      const curFile = path.join(absPath, fileName);
      if (fs.statSync(curFile).isFile()) {
        const name = path.parse(fileName).name
        if (onlyRequireHandlers) {
          // For handlers, only load files named after CRUD actions
          if (crudFileNames.includes(name.toLowerCase())) {
            filesToReturn[name.toLowerCase()] = require(path.resolve(curFile));
          }
        } else {
          // Load all files
          filesToReturn[name] = require(path.resolve(curFile));
        }
      } else if (fs.statSync(curFile).isDirectory()) {
        // Regular directory, recurse
        filesToReturn[fileName] = loadDir(curFile, onlyRequireHandlers);
      }
 } // END for
 return filesToReturn
} //END loadDir
