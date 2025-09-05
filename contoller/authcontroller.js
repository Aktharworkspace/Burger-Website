import mongoose from "mongoose";
import { User } from "../models/user";
import bcrypt from "bcrypt";
import JWT from "jsonwebtoken";


export const createUser = async(req,res)=>{
    
    try{
       const {name,email,password,phone} = req.body;
       if(!name || !email || !password || !phone){
        res.status(400).json({error:"please provide the required credentials"});
        return
       }

       const existinguser = await User.findOne({email});
       if(existinguser){
        res.status(400).json({error:"the user already exits"});
        return
       }

       const hasedpassword = await bcrypt.hash(password,12);
 

       const newUser = await User.create({
        name,
        email,
        password:hasedpassword,
        phone
       })

       res.status(201).json({message:"new user created",
        newuser:{
            name:newUser.name,
            email:newUser.email,
            phone:newUser.phone
        }
       });

       

    }catch(err){
        console.log("error in creating a user",{error:err});
        res.status(500).json({error:"error in creating a new user"})
    }

     
}


export const LoginUser = async(req,res)=>{
    
    try{

        const {password,email}  = req.body;
    if(!email || !password){
        res.status(400).json({error:"please provide the main creadentials"});
        return
    }

    const existingUser = await User.findOne({email});
    if(!existingUser){
        res.status(404).json({error:"user not found"});
        return
    }

   const  isMatch = await bcrypt.compare(password,existingUser.password);
   if(!isMatch){
    res.status(401).json({error:"error invalid password"});
    return
   }

    const token = JWT.sign(
        {
                name:existingUser.name,
                email:existingUser.email,
                id:existingUser._id,
                role:existingUser.role
            },process.env.JWT_SECRET,{expiresIn:"15m"} )

    res.status(200).json({message:"user logged in sucessfully",
        loggedUser:{
            token,
            email:existingUser.email,
            name:existingUser.name,
            id:existingUser._id,
            role:existingUser.role          
        }
    })



    }catch(err){
        console.log("error in logging in the  user",{error:err});
        res.status(500).json({error:"error in logging in the user"})
    }

     
}





