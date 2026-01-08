const express = require("express");

const dotenv = require("dotenv");
const {connect} = require("./config/database")
const authRoutes = require("./routes/authRoutes")

dotenv.config();
connect();
const app = express();
app.use(express.json());



app.use("/api/v1/auth",authRoutes);




app.listen(3000,()=>{
    console.log("server is running")
})