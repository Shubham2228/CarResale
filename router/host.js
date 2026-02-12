const express=require('express');
const hostRouter=express.Router();
const path=require('path');

hostRouter.get("/cars",(req,res,next)=>{
  console.log(req.url,req.method);
  res.sendFile(path.join(__dirname,'../','view','form.html'));
  // res.send(`
  //   <h1>Enter car details</h1>
  //   <form action="/host/cars" method="post">
  //     <input type="text" name="company" placeholder="Company">
  //     <input type="text" name="model" placeholder="Model">
  //     <input type="number" name="contact number" placeholder="Contact Number">
  //     <input type="submit" value="Submit">
  //   </form>
  //   <a href="/">Back to home</a>
  //   `)
})
hostRouter.post('/cars',(req,res,next)=>{
  console.log(req.url,req.method,req.body);
  res.sendFile(path.join(__dirname,'../','view','detail.html'));
  // res.send(`
  //   <h1>Car details submitted successfully</h1>
  //   <a href="/">Back to home</a>
  //   `)
})
module.exports=hostRouter;