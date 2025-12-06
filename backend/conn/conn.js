const { response } = require("express");
const mongoose = require ("mongoose");
const conn= async(req,res)=>{
   try{  await mongoose.connect("mongodb+srv://user:qwertyuiop@cluster0.71hhpti.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
     .then (()=>{
        console.log ("connected priyaanshu");
     })

   }catch (error){
    res.status(400).json({
        message: "Not connected",
    });
   }
};
conn();