const postModel = require("../models/post.model")
const ImageKit = require("@imagekit/nodejs")
const {toFile} = require("@imagekit/nodejs")
const jwt = require("jsonwebtoken")
const likeModel = require("../models/like.model")
const { post } = require("../routes/post.route")


/* imagekit key pass karo */
const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

/* to create post 
POST /api/post/
*/
async function createPostController(req,res){
    /* console.log(req.body,req.file); */

  
    
    /* image kit me bhej do */
    const file =await client.files.upload({
  file: await toFile(Buffer.from(req.file.buffer), 'file'),
  fileName: 'test',
});


/* create post  */

const post = await postModel.create({
  caption:req.body.caption,
  imgUrl:file.url,
  user:req.user.id
})

res.status(201).json({
  message:"post created successfully",
  post
})

}


/* to get all post [protected]
GET /api/post 
 */
async function getPostController(req,res){
 

  /* find kare gepost hai ya nahi user ke pass */
  const post = await postModel.find({
    user:req.user.id
  })

  if(!post){
    return res.status(404).json({
      message:"page not found"
    })
  }

  res.status(200).json({
    message:"post fetched successfully",
    post
  })
}

/* to get specific post [protected]
GET /api/post/details/:postId
 */
async function getPostDetailController(req,res){
  
  let userId = req.user.id
  let postId = req.params.postId

  const post = await postModel.findById(postId)
  if(!post){
    return res.status(404).json({
      message:"page not found"
    })
  }

  const isValid = post.user.toString()===userId
  if(!isValid){
    return res.status(401).json({
      message:"Unauthorized user"
    })
  }

  res.status(200).json({
    message:"post fetched successfully",
    post
  })
}


/* 
@route /api/post/like/:postId
@description to like a post
 */
async function likePostController(req,res){
  const username = req.user.username
  const postId = req.params.postId

  /* @check is post exists
   */
  const isPost = await postModel.findById(postId)
  if(!isPost){
    return res.status(404).json({
      message:"post not found"
    })
  }

  /*@check 
   */
  const isLike = await likeModel.findOne({
      post:postId,
    user:username
  })
  if(isLike){
    return res.status(401).json({
      message:"Already like a post"
    })
  }

  /*@success  
   */
  const like = await likeModel.create({
    post:postId,
    user:username
  })

  res.status(200).json({
    message:"Post like successfully",
    like
  })
}
/* unlike post */
async function unLikePostController(req,res){
  const postId = req.params.postId
  const username = req.user.username

  const isLiked = await likeModel.findOne({
    post:postId,
    user:username
  })

  if(!isLiked){
    return res.status(400).json({
      message:"You did not like post"
    })
  }

  await likeModel.findByIdAndDelete({_id:isLiked._id})

  return res.status(200).json({
    message:"post Unlike successfully"
  })
  
}
/*
@route /api/post/feed
@description to get all post 
 */

async function getAllFeeds(req,res){

  const user = req.user

  const feed = await Promise.all((await postModel.find({}).sort({_id:-1}).populate("user").lean())
  .map(async(post)=>{ 

    const isLiked = await likeModel.findOne({
      user:user.username,
      post:post._id
    })

    post.isLiked = Boolean(isLiked)
    return post
  }))
  
  res.status(200).json({
    message:"post fetched successfully",
    feed
  })

}


module.exports ={
    createPostController,
    getPostController,
    getPostDetailController,
    likePostController,
    unLikePostController,
    getAllFeeds
}