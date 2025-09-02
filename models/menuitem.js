import mongoose from "mongoose";


const MenuItemSchema  = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    isAvailable:{
        type:Boolean,
        default:true
    },
    imageUrl:{
        type:String
    },
    
},{timestamps:true})


export const Menuitems = mongoose.model("MenuItems",MenuItemSchema)