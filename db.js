const mongoose = require("mongoose");
const connectDB = async()=>{
    try{
        await mongoose.connect("mongodb+srv://devu0425:xnIkfziXOyfm5d0S@cluster1.bn7itr0.mongodb.net/mock");
        console.log("MongoDB Connected");
    }catch(error){
        console.log("Databse connection error:",error);
        process.exit(1);
    }
};

module.exports = connectDB;