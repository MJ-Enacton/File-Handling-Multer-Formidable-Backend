import mongoose from "mongoose";

async function connect(url){
    try{
        await mongoose.connect(url)
        console.log("Connected to database");
    }catch(err){
        console.log(err);
    }
}

export default connect