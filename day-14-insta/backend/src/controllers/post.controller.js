const mongoose=require("mongoose")
const ImageKit =require("@imagekit/nodejs")
const {toFile}= require("@imagekit/nodejs")


const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

async function createPostController(req,res){
 const file = await client.files.upload({
  file: await toFile(Buffer.from(req.file.buffer), 'file'),
  fileName: 'fileName',
});

 res.send(file)
}


module.exports = {
    createPostController,
}