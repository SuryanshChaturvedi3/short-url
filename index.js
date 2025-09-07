const express = require("express");
const urlRoute = require("./routes/url")
const connectToMongoDb=require("./connection")
const URL = require("./models/url")

const app = express();
const PORT =8001;

/*---------------------------Database Connect-------------------------*/
connectToMongoDb('mongodb://localhost:27017/short-url')
    .then(() =>console.log("Mongodb Connected"))

app.use(express.json());
 /*Middleware*/

app.use("/url",urlRoute)

/*------------------------Redirect Routes----------------*/
app.get ('/:shortid',async(req,res)=>{
    const shortId= req.params.shortid;
   const entry = await URL.findOneAndUpdate({
        shortId 
    },{
         $push:{
            visitHistory:{timestamps : Date.now(),}
         }
    })
    res.redirect(entry.redirectUrl)
})

app.listen(PORT,()=>{
    console.log(`Server Started at PORT :${PORT} `)
})
