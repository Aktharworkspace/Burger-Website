import { OrderModel } from "../models/order";
import { Menuitems } from "../models/menuitem";


// export const PlaceOrder = async(req,res)=>{
//     try{
//        const {name,items,phone,email} = req.body;
//        const userId = req.user.id;

//        let totalamount = 0;
//        for(const item of items){
//         const menuItem = await Menuitems.findById(item.menuitem);
//         if(!menuItem){
//             res.status(404).json({error:"cannot find the item in menu"});
//             return
//         }

//         totalamount += menuItem.price * item.quantity
//        }

//        const order = await OrderModel.create({
//         user:userId,
//         name,
//         email,
//         phone,
//         totalamount,
//         items
//        })

//        res.status(201).json(order);

//     }catch(err){
//         console.log("There was a error in placing the order");
//         res.status(500).json({error:"error in placing the order",err})
//     }
// }


// export const GetOrder = async(req,res)=>{
//     try{ 
//         const {id} = req.params;
//         const fetchedOrder = await OrderModel.findById(id).populate("items.menuitem").populate("user");
//         if(!fetchedOrder){
//             return res.status(404).json({error:"cannot find the order"})
//         }
//         res.status(200).json(fetchedOrder)

//     }catch(err){
//         console.log("There was a error in getting  the order");
//         res.status(500).json({error:"error in getting  the order",err})
//     }
// }



// export const getAllOrders  = async(req,res)=>{
//     try{
//        const getAll = await OrderModel.find().populate("items.menuitem").populate("user");
//         if(!getAll || getAll.length === 0){
//             res.status(404).json({error:"cannot find any orders"});
//             return
//         }

//         res.status(200).json(getAll)

//     }catch(err){
//         console.log("error cannot get all orders")
//         res.status(500).json({error:"cannit get all the order details"});
//     }

// }


export const PlaceOrder = async(req,res)=>{
    try{

        const {name,email,phone,items} = req.body
        const userId = req.user.id;


        let totalamount = 0;
        for(const item of items){
            const menuItem  = await Menuitems.findById(item.menuitem);
            if(!menuItem){
                return res.status(404).json({error:"item not found in the menu"});
            }
           totalamount += menuItem.price * item.quantity;
        }

        const order = await OrderModel.create({
            name,
            user:userId,
            email,
            phone,
            totalamount,
            items
        })

        res.status(201).json(order);

    }catch(err){
        console.log("error in placing the order",err);
        res.status(500).json({error:err.message})
    }
}



export const getOneOrder = async(req,res)=>{
    try{
        const {id} =  req.params;
    const fetchedOrder = await OrderModel.findById(id).populate("items.menuitem").populate("user");
    if(!fetchedOrder){
        res.status(404).json({error:"Cannot find the order"});
        return
    }

    res.status(200).json(fetchedOrder)
    }catch(err){
         console.log("error in getting  the order",err);
        res.status(500).json({error:err.message})
    }
    
}


export const getAllOrders = async(req,res)=>{
    try{
        const getAll = await OrderModel.find().populate("items.menuitem").populate("user");
        if(!getAll || getAll.length === 0){
            res.status(404).json({error:"orders not found"});
            return
        }
        res.status(200).json(getAll)
    }catch(err){
        console.log("error in getting all the orders",err);
        res.status(500).json({error:err.message})
    }
}



export const updatedOrderStatus = async(req,res)=>{
    try{

       const {id} = req.params;
       const {status} = req.body;

       const validOrderStatus = ["pending","cancelled","preparing","delivered","ready"];
       if(!validOrderStatus.includes(status)){
        res.status(400).json({error:"not a valid status"});
        return
       }

       const updatedstatus = await OrderModel.findByIdAndUpdate(id,
        {
            status
        },
        {
            new:true
        }
       )

       .populate("items.menuitem")
       .populate("user");

       if(!updatedstatus){
        return res.status(404).json({error:"order was not found"})
       }

       res.status(200).json(updatedstatus)

    }catch(err){
        console.log("error in updating the order details",err);
        res.status(500).json({error:err.message})
    }
}