//import mongoose

const mongoose=require('mongoose')


const connectionstring=process.env.DATABASE

mongoose.connect(connectionstring).then(()=>{
    console.log('connect to mongo db');
    
}).catch((err)=>{
    console.log("error",err);
    
})