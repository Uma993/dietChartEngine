require("dotenv").config();
const PORT = process.env.PORT;
const express = require("express");
const connectDB = require("./config/database");
const app = express();

//Connect to MongoDB
connectDB();

//resolving dns errors
const dns = require("dns");

//Set DNS Server
dns.setServers(['8.8.8.8']);


app.get('/api/health',(req,res)=>{
    res.json({status:'ok'});
});

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}/api/health`);
});

