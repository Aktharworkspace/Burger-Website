import express  from "express";
import dotenv from "dotenv";
import route from "./routers/menuroute.js";
import cors from "cors"
const app  = express();
dotenv.config();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(cors({
    origin:"http://localhost:5000",
    methods:["GET","POST","PUT","DELETE"],
    credentials:true
}))

app.use(cors());

app.use("/api",route);

const port  = process.env.PORT || 5004;

app.listen(port,()=>{
    console.log(`The website is running the ${port}`)
})