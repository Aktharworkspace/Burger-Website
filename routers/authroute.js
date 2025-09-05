import express from "express";
import { createUser, LoginUser } from "../contoller/authcontroller";
const route = express.Router();



route.post("/register",createUser);
route.post("/login",LoginUser);