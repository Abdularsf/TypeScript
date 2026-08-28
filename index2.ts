import express from "express"
import mongoose from "mongoose"

const app = express();

// app.use(express.json());

// interface Signup{
//     username : string,
//     password : string
// }

// app.post("signup",(req,res) =>{
//     const body:Signup = req.body
// })

interface User {
    firstName: string,
    lastName: string,
    email: string,
    age: number
}

function isLegal(user: User): boolean {
    if (user.age > 18) {
        return true
    }
    return false;
}

let user1: User = {
    firstName: "harkirat",
    lastName: "Singbh",
    email: "harkoirat@gmail.com",
    age: 22
}