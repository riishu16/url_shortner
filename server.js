import express from 'express'
import mongoose from 'mongoose';
import 'dotenv/config';
import {shortUrl,getOriginalUrl} from './controllers/url.js'

const app = express();

app.use(express.urlencoded({extended:true}))

mongoose.connect(process.env.MONGO_URI,{
    dbName:process.env.DB_NAME
}).then(()=>console.log("MongoDb Connected..!")).catch((err)=>console.log(err))

//rendering the ejs file
app.get('/',(req,res)=>{
    res.render("index.ejs", {shortUrl :null})
})

//shorting url
app.post('/short',shortUrl)

//redirect to original short code :- dynamic routing
app.get('/:shortCode',getOriginalUrl);

const PORT = process.env.PORT || 8000;

app.listen(PORT,()=>console.log(`server is running on port ${PORT}`))