
import { Menuitems } from "../models/menuitem";
import mongoose from "mongoose";

export const CreateMenuItems = async(req,res)=>{
    try{

      const {name,description,price,isAvailable,imageUrl} = req.body;

      if(!name ||  !price){
        res.status(400).json({error:"provide the important details for the items"});
        return
      }

      const existingitem = await  Menuitems.findOne({name});
      if(existingitem){
        res.status(409).json({error:"item already exists"})
        return
      }
       
      const newitem = await Menuitems.create({
        name,
        description,
        price,
        isAvailable,
        imageUrl,
      })

      res.status(201).json({"new item created":newitem});
      return

    }catch(err){
        console.log("error",{error:err.message});
        res.status(500).json({error:"error in creating new item"})
    }
}


export const UpdateMenuItems = async(req,res)=>{
    try{
       const {id} = req.params;
       const {name,description,price,isAvailable,imageUrl} = req.body;

       const existingitem  = await Menuitems.findById(id);
       if(!existingitem){
        res.status(400).json({error:"cannot update a non exxisting item"});
        return
       }

      if(description){
        existingitem.description = description
      }

      if(price){
        existingitem.price = price
      }

     if (isAvailable !== undefined) {
         existingitem.isAvailable = isAvailable;
        }

      if(imageUrl){
        existingitem.imageUrl = imageUrl
      }

      await existingitem.save();

      
      res.status(200).json({message:"there has been a update"})

    }catch(err){
        console.log("error",{error:err.message})
        res.status(500).json({error:"error in updating  item"})
    }
}


export const DeleteMenuItems = async(req,res)=>{
    
    try{
       const {id} = req.params;
      const existingitem  = await Menuitems.findById(id);

       if(!existingitem){
          res.status(400).json({error:"the item did  not exist previously"});
          return
         }

         await existingitem.deleteOne();

        
             res.status(200).json({message:"item has been sucessfully deleted"})
  
    }catch(err){
        console.log("error",{error:err.message})
        res.status(500).json({error:"error in deleting existing  item"})
    }
}


export const GetAllMenuItems = async(req,res)=>{
    try{
      const allitems = await Menuitems.find();
      res.status(200).json(allitems);

    }catch(err){
        console.log("error",{error:err.message})
        res.status(500).json({error:"error in displaying all items"})
    }
}


export const getOneItem = async(req,res)=>{
  try{
   const {id} = req.params;
   const SingleItem  = await Menuitems.findById(id);
   if(!SingleItem){
    res.status(404).json({error:"cannot find single item"});
    return
   }

   res.status(200).json(SingleItem)


  }catch(err){
    console.log("error in fetching one item",{error:err.message});
    res.status(500).json({error:"error in fetching one item"})
  }
}