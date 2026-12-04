const mongoose = require("mongoose");

const connectDB = async() => {
    try{
        const con = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MongoDB connected on ${con.connection.host}`);
            
        mongoose.connection.on('error',(err)=>{
            console.error(`error occured : ${err}`);
        });

        mongoose.connection.on('disconnected',()=>{
            console.warn("MongoDB Connection closed");
        });

        process.on('SIGINT',async()=>{
            await mongoose.connection.close();
            console.log("connection closed on app termination");
            process.exit(0);
        });
    }
    catch(error){
        console.log("Error "+error);
        process.exit(1);
    }
};

module.exports = connectDB;