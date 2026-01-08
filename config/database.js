const mongoose = require("mongoose");

require("dotenv").config();

exports.connect = ()=>{
    mongoose.connect(process.env.MONGO_URL)
    .then(()=>console.log("db connected succesfully"))
    .catch(()=>console.log("db connection error"))

}

