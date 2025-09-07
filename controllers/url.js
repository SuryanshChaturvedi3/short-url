const URL =require("../models/url");
const shortid = require("shortid")

async function handleGenerateNewShortUrl(req,res){
    const body = req.body;
    console.log("Request body:", body);
    if(!body.url)
         
        return res.status(400).json({error :'Url is Required'})
   const shortID =shortid.generate();
     console.log("Generated shortId:", shortID); // 🔍 Debug

   await URL.create({
    shortId: shortID,         // ✅ same as schema
        redirectUrl: body.url,    // ✅ same as schema
    visitHistory:[],
   });
   return res.json({id: shortID});
}

async function handleGetAnalytics(req,res) {
  const shortId = req.params.shortId;
  const result = await URL.findOne({shortId}) 
  return res.json({totalClicks:result.visitHistory.length,
    analytics:result.visitHistory})
}
module.exports = { handleGenerateNewShortUrl,handleGetAnalytics };
