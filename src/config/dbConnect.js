import mongoose from "mongoose"

const url = "mongodb+srv://ROHIT:ROHIT@cluster0.nrmbhqq.mongodb.net/"

export async function dbconnect(){
    try {
        await mongoose.connect(url)
        console.log("Mongo Db Connected");
     } catch (error) {
        console.log("Mongo Db not Connected",error);

     }
        
    
}