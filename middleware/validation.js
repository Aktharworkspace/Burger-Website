import asynchandler from "express-async-handler";
import JWT from "jsonwebtoken";
import bcrypt from "bcrypt"

export const Validation  = asynchandler(async(req,res,next)=>{
    let token
    const authHeader = req.headers.authorization || req.headers.Authorization; 
    if(authHeader && authHeader.startsWith("Bearer ")){
        try{
         token = authHeader.split(" ") [1];
        const decoded =  JWT.verify(token,process.env.JWT_SECRET);
        req.user = decoded;
        next()
        }catch(err){
          res.status(401).json({error:"cannot verify token validation failed"})
        }   

        
    }else{
      console.log("please provide a valid token");
      res.status(401).json({error:"invalid token"})
    }
})



export const authAdmin = async(req,res,next)=>{
   if(req.user.role !== "admin"){
    res.status(401).json({error:"not a authorized user"});
    return
   }
   next()
}