const express  = require("express");
const cors = require("cors");
const connectDB = require("./db");
const userRoutes = require("./routes/userRoutes");
const app = express();
require("dotenv").config();
//middleware
app.use(cors());
app.use(express.json());

//database connection
connectDB();

//routes
app.use("/api/users",userRoutes);

//test Routes
app.get("/",(req,res)=>{
    res.send("Server is Running...");
})

const PORT=5000;

app.listen(PORT,()=>{
    console.log(`Serveris rinning on ${PORT}`); 
});

