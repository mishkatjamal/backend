const postModel = require("../models/post.model")
const ImageKit = require("@imagekit/nodejs")
const {toFile} = require("@imagekit/nodejs")
const jwt = require("jsonwebtoken")

/* imagekit key pass karo */
const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

/* to create post 
POST /api/post/
*/
async function createPostController(req,res){
    /* console.log(req.body,req.file); */

    /* token  */

    const token = req.cookies.token
    if(!token){
      return res.status(401).json({
        message:"unauthorized token"
      })
    }

    let decoded = null

    try {
      decoded = jwt.verify(token,process.env.JWT_SECRET)
    } catch (err) {
      return res.status(401).json({
        message:"unauthorized user"
      })
    }

    
    /* image kit me bhej do */
    const file =await client.files.upload({
  file: await toFile(Buffer.from(req.file.buffer), 'file'),
  fileName: 'test',
});


/* create post  */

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


/* to get all post [protected]
GET /api/post 
 */
async function getPostController(req,res){
  const token = req.cookies.token
  if(!token){
    return res.status(401).json({
      message:"Unauthorized user"
    })
  }

  /* decode kare ge  */
  let decoded = null

  try {
    decoded = jwt.verify(token,process.env.JWT_SECRET)
  } catch (err) {
    return res.status(401).json({
      message:"Unauthorized user"
    })
  }

  /* find kare gepost hai ya nahi user ke pass */
  const post = await postModel.find({
    user:decoded.id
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
   const token = req.cookies.token
  if(!token){
    return res.status(401).json({
      message:"Unauthorized user"
    })
  }

  /* decode kare ge  */
  let decoded = null

  try {
    decoded = jwt.verify(token,process.env.JWT_SECRET)
  } catch (err) {
    return res.status(401).json({
      message:"Unauthorized user"
    })
  }

  let userId = decoded.id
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


module.exports ={
    createPostController,
    getPostController,
    getPostDetailController
}