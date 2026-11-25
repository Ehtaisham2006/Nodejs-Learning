// built-in Event Listener

// const fs = require('fs');

// const myRead = fs.createReadStream("./myfile.txt");

// myRead.on('open',()=>{
//     console.log("My File.txt fiel is opened");  
// })

// Customized Event Listener

const event = require("events");

const eventEmitter = new event.EventEmitter();

eventEmitter.on('play', (type)=>{
    console.log(`I am Playing ${type}`)
})

eventEmitter.emit('play',"Tennis")