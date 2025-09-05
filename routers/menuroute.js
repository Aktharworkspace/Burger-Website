import express from "express";
import { CreateMenuItems, DeleteMenuItems, GetAllMenuItems, getOneItem, UpdateMenuItems } from "../contoller/menucontroller";
import { authAdmin, Validation } from "../middleware/validation";
const route = express.Router();


route.post("/createmenu",Validation,CreateMenuItems);
route.put("/updatemenu/:id",Validation,authAdmin,UpdateMenuItems);
route.delete("/deletemenuitem/:id",Validation,authAdmin,DeleteMenuItems)
route.get("/getoneitem/:id",Validation,getOneItem);
route.get("/getallitems",Validation,GetAllMenuItems)

export  default route;


