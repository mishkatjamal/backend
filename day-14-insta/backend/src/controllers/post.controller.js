const ImageKit =require("@imagekit/nodejs")
const {toFile}= require("@imagekit/nodejs")
const jwt = require("jsonwebtoken");
const postModel = require("../models/post.model");
const likeModel = require("../models/like.model")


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
  user:req.user.id,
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


  const post = await postModel.find({
    user:req.user.id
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


  const userId = req.user.id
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

/* 
POST /api/post/like/:postId
 */
async function likeController(req,res) {
  const username = req.user.username
  const postId = req.params.postId
  /* console.log(username); */
  
  const isPost = await postModel.findById(postId)
  if(!isPost){
    return res.status(404).json({
      message:"Post not found"
    })
  }

  const isLiked = await likeModel.findOne({
     post:postId,
    user:username
  })
  if(isLiked){
    return res.status(401).json({
      message:"You alredy liked this post"
    })
  }

  const post = await likeModel.create({
    post:postId,
    user:username
  })

  res.status(201).json({
    message:`successfully like a post`,
    post
  })

}


module.exports = {
    createPostController,
    getPostController,
    getPostDetailController,
    likeController
}