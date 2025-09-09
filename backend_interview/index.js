
require('dotenv').config()



//import  express
const express = require('express')

//import cors
const cors=require('cors')



//import route
const route=require('./router/route')

//import db
const db=require('./config/db')
//create a server app using express
const interview=express()

// implementing cors
interview.use(cors())

interview.use(express.json())
interview.use(route)
const PORT = process.env.PORT || 3000;

// Server listen 
interview.listen(PORT ,()=>{
     console.log("Movie SERVER LISTENING ON THE PORT ",PORT);
     
})