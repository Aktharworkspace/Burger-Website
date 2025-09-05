import express from "express";
import { Validation,authAdmin } from "../middleware/validation";
import { getAllOrders, getOneOrder, PlaceOrder, updatedOrderStatus } from "../contoller/ordercontroller";


const route = express.Router();


route.post("/order",Validation,PlaceOrder);
route.get("/order/:id",Validation,getOneOrder);
route.get("/getallorders",Validation,authAdmin,getAllOrders);
route.put("/updatestatus/:id",Validation,authAdmin,updatedOrderStatus)