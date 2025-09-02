import mongoose from "mongoose";


export const dbconnection  = async()=>{
    const connection = await mongoose.connect();
    console.log(`The data base is connected in ${connection.connect} and name is `)
}

