const express=require('express');
const app=express();
const bodyParser=require('body-parser');
const userRouter=require('./router/user');
const hostRouter=require('./router/host');
const path=require('path');


app.use((req,res,next)=>{
  console.log(req.url,req.method,req.body);
  next();
})

app.use(userRouter);
app.use(bodyParser.urlencoded({extended:true}));
app.use("/host",hostRouter);

app.use((req,res,next)=>{
  res.status(404).sendFile(path.join(__dirname,'view','404page.html'));
})
const PORT=3000;
app.listen(PORT,()=>{
  console.log(`Server is running on port http://localhost:${PORT}`);
})



