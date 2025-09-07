const mongoose = require("mongoose");

/*---------------Create Schema--------------------*/
 const urlSchema = new mongoose.Schema({
    //----------property-----------
    shortId:{type:String,required:true,unique:true,},
    redirectUrl:{type:String,required:true},
    visitHistory:[{timestamps:{type:Number}}]
 },
 {timestamps:true}
 /*konsi entry kb hui h */
);


 const URL = mongoose.model("url",urlSchema)
 module.exports=URL