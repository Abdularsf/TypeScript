import express from "express"
import mongoose from "mongoose"

const app = express();

app.use(express.json());

interface Signup{
    username : string,
    password : string
}

app.post("signup",(req,res) =>{
    const body:Signup = req.body
})