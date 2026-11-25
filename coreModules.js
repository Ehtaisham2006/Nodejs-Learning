const myFile = require('fs').writeFileSync;
console.log("Core Modules");   // global core module
 
// myFile.writeFileSync("CoreModulesNodejs.txt","Nodejs Through Techzeen Bhai classfellow of Sir Syed Musab"); Non-global core module
// OR

myFile("CoreModulesNodejs.txt","Nodejs Through Techzeen Bhai classfellow of Sir Syed Musab");