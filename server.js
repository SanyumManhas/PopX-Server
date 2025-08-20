const express = require('express');
const app = express();
const mongoose = require('mongoose');
require('dotenv').config(); 
const port = process.env.PORT || 9000;
const http = require("http");

const cors = require('cors');

const server = http.createServer(app);

app.use(cors());

mongoose.connect("mongodb+srv://msanyum:TWF6QtfgfpTKg8it@cluster0.e7jutxp.mongodb.net/Users?retryWrites=true&w=majority&appName=Cluster0").then(()=>{
    console.log("Connected to Mongodb")
}).catch((e)=>{
    console.log("Error while connecting to db" + e.message);
})

app.use(express.json());

const userRoutes = require('./Routes/userRoutes');

app.use(userRoutes);


server.listen(port, ()=>{
    console.log("Server running on Port " + port)
})


