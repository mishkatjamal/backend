const ImageKit =require("@imagekit/nodejs")
const {toFile}= require("@imagekit/nodejs")
const jwt = require("jsonwebtoken");
const postModel = require("../models/post.model");

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

/* POST  
/api/post/
 */
async function createPostController(req,res){
 /*  console.log(req.body,req.file); */
  /* 
  post create kar ne ke liye 3 cheez cahiye hogi 
  1:- caption (req.body)
  2:-image url (file.url)
  3:-user (req.cookies.token)
   */

  const token = req.cookies.token

  /* check karo token hai ya nahi */
  if(!token){
    return res.status(401).json({
      message:"unauthorized user"
    })
  }
  let decoded = null
  try{
    decoded =jwt.verify(token,process.env.JWT_SECRET)
  }catch(err){
    res.status(401).json({
      message:"unauthorized user"
    })
  }

  /* console.log(decoded.id); */
  /* ye id bhejege */
  

  /* 
  image kit per image bhej ne ke liye save karne ke liye
   */
 const file = await client.files.upload({
  file: await toFile(Buffer.from(req.file.buffer), 'file'),
  fileName: 'fileName',
  folder:"backend/instaclone"
});

/* teeno cheeze milne ke baad post cerate kare ge model se  */
const post = await postModel.create({
  caption:req.body.caption,
  imgUrl:file.url,
  user:decoded.id
})

res.status(201).json({
  message:"post created successfully",
post
})
}

/* 
GET 
/api/post/ [protected]
 */

async function getPostController(req,res){
  /* token nikalo taki verify kar sake kis user ne request ki hai */
  const token = req.cookies.token
  /* agar token nahi mila to */
  if(!token){
    return res.status(401).json({
      message:"Unauthorized token"
    })
  }

/* token milne ke baad hum log check kare ge hmare server ne ho token bnaya hai na */
  let decoded = null
  
  try {
    decoded = jwt.verify(token,process.env.JWT_SECRET)
  } catch (err) {
    res.status(401).json({
      message:"Unauthorized token"
    })
  }

  const post = await postModel.find({
    user:decoded.id
  })

  res.status(200).json({
    message:"post fetched successfully",
    post
  })

}

/* 
GET /api/post/detail/:postid   [protected]
 */
async function getPostDetailController(req,res){
   /* token nikalo taki verify kar sake kis user ne request ki hai */
  const token = req.cookies.token
  /* agar token nahi mila to */
  if(!token){
    return res.status(401).json({
      message:"Unauthorized token"
    })
  }

/* token milne ke baad hum log check kare ge hmare server ne ho token bnaya hai na */
  let decoded = null
  
  try {
    decoded = jwt.verify(token,process.env.JWT_SECRET)
  } catch (err) {
    res.status(401).json({
      message:"Unauthorized token"
    })
  }

  const userId = decoded.id
  const postId = req.params.postId

  const post = await postModel.findById(postId)

  if(!post){
    return res.status(404).json({
      message:"page not found"
    })
  }

  const isValid = post.user.toString() === userId

  if(!isValid){
    return res.status(403).json({
      message:"Forbidden content"
    })
  }
  
  res.status(200).json({
    message:"Post fetched successfully",
    post
  })

}


module.exports = {
    createPostController,
    getPostController,
    getPostDetailController
}