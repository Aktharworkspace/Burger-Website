import mongoose from "mongoose";


const OrderSchema = new mongoose.Schema({
    user:{
        type:String,
        ref:"User",
        required:true
    },
    items:[
        {
            menuitem:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"Menuitems",
                required:true
            },
            quantity:{
                type:Number,
                required:true,
                min:1
            }
        }
    ],
    totalamount:{
        type:Number,
        required:true
    },
    name:{
        type:String,
        required:true
    },
   email:{
     type:String,
     required:true
   },
   phone:{
      type:String,
     required:true
   },
   status:{
    type:String,
    enum:["pending","cancelled","preparing","delivered","ready"],
    default:"pending"
   }
},{timestamps:true})


export const OrderModel = mongoose.model("OrderModel",OrderSchema)