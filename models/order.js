import mongoose from "mongoose";


const OrderSchema = new mongoose.Schema({
    items:[
        {
            menuitems:{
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
    customername:{
        type:String,
        required:true
    },
   customeremail:{
     type:String,
     required:true
   },
   customerphone:{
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