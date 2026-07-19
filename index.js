import dns from "node:dns";

dns.setServers(["1.1.1.1", "1.0.0.1"]);


import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import {connectdb} from "./utils/Database.js"
import { User } from "./model/user.model.js";
import userRouter from "./router/userRouter.js";
dotenv.config();
const app=express()
app.use(morgan())
app.use(express.json())
app.use("/api/v1/user", userRouter)

const port=process.env.PORT||8000

// const data=[{
//     user:"hassan",
//     id:98749,
// },{
//     user:"developer",
//     id:45649,
// }
// ]
connectdb()

app.get("/userdata",(req,res)=>{
    res.send(data)
})

const data=[]
app.post("/datas",(req,res)=>{
    data.push(req.body)
    res.send("post data is working")
})


app.listen(port,()=>{
    console.log("hello port is running");
    
})