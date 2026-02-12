const express=require('express');
const userRouter=express.Router();
const path=require('path');
userRouter.get("/",(req,res,next)=>{
  console.log(req.url,req.method,req.body);
  res.sendFile(path.join(__dirname,"../view/home.html"));
    
})
module.exports=userRouter;