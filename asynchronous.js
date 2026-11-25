// console.log("a")

// setTimeout(()=>{
//     console.log("b")
// },2000)

// console.log("c")

//Problem
// let firstName = "Ehtaisham"
// let LasttName = ""

// setTimeout(()=>{
//    LasttName = "Ali"
// },2000)

// console.log(firstName + " " + LasttName)
// console.log(LasttName)

//Solution

let firstName = "Ehtaisham";
let LasttName = "";

const setLastName = new Promise((resolve, reject) => {
  setTimeout(() => {
    // LasttName = "Ali";
    resolve("Ali");
  }, 2000);
});

// setLastName.then((data)=>{
//     LasttName = data
// console.log(firstName + " " + LasttName);
// })

console.log("Hello Dude")

// By using async await instead of .then()

const displayName = async()=>{
    LasttName = await setLastName;
    console.log(`${firstName} ${LasttName}`)
}

displayName();
