const mongoose = require("mongoose");
const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGO);
        console.log("MongoDB Connected");
    }catch(error){
        console.log("Databse connection error:",error);
        process.exit(1);
    }
};

module.exports = connectDB;