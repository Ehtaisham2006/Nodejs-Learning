const  fs = require("fs");

fs.writeFileSync("Show.txt","NODE JS PRACTICE THROUGH TECHZEEN")

const path = require("path");

const myFolder = path.join(__dirname, "myfolder")
console.log(myFolder)

for(let i = 0 ; i < 3 ; i++){
    fs.writeFileSync(`${myFolder}/show${i}.txt`, "This is File no # " + i)
}


// For files name in terminal
// fs.readdir(myFolder,((err , items)=>{
// //  console.log(items)
// items.forEach((file)=>{
//  console.log(file)
// })
// }))

