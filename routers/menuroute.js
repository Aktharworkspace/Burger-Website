import express from "express";
const route = express.Router();


route.get("/welcome",(req,res)=>{
    console.log("hello and welcome to this web")
})



export  default route;