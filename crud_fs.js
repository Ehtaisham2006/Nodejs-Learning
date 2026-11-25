const fs = require("fs");
const path = require("path");

const myCrud = path.join(__dirname, "CRUD");
const mypath = `${myCrud}/crud.txt`;

// CREATE
fs.writeFileSync(mypath, "CRUD = Create Read Update Delete");


// READ
// fs.readFile(mypath , 'utf-8', ((err ,  file )=>{

//         //  console.log(file)   Buffer numbers
//         // //console.log(file.toString())
//         //  console.log(file)   Using utf-8
// }))




// Update
// fs.appendFile(mypath , " in Node JS Practice" , (err)=>{
//  if(!err){
//     console.log("You File has been updated Successfully! ")
//  }
// })



// Delete
// fs.unlinkSync(mypath)




// Rename
fs.rename(mypath, `${myCrud}/renameCRUD.txt`, (err) => {
  if (!err) {
    console.log("Your File has been updated Successfully!");
  }
});
