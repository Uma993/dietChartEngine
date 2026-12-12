require("dotenv").config();
const PORT = process.env.PORT;
const cors = require("cors");
const express = require("express");
const connectDB = require("./config/database");
const app = express();

//cors set up
app.use(cors({
    origin: 'http://localhost:5173'
}));

//resolving dns errors
const dns = require("dns");

//Set DNS Server
dns.setServers(['8.8.8.8']);

//Connect to MongoDB
connectDB();

app.use(express.json());
app.use("/api/recipe",require("./routes/recipeRoutes"));

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}/api/recipe`);
});



