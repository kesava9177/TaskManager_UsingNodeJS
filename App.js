const connectdb=require('./Db/connect');
const express=require('express');
const router=require('./routes/tasks');
const notFound=require('./middleware/notFound');
require('dotenv').config();
const app=express();
app.use(express.static('./public'));
app.use(express.json());

app.use('/api/v1/tasks',router);
app.use(notFound);

const port=3000;

const start=async()=>{
    try{
    await connectdb(process.env.MONGODB_URL);
        app.listen(port,console.log(`Server is listening on port ${port}...`));
    }catch(error){
        console.log(error);
    }   
}
start();