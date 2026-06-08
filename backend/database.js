import mongoose from "mongoose";

mongoose.connect("mongodb://localhost:27017/prueba")

const connection = mongoose.connection;

connection.once("open", ()=>{
    console.log("db is connected")
});

connection.on("closed", ()=>{
    console.log("db is disconnected")
});

connection.on("error", ()=>{
    console.log("error found: ")
});


