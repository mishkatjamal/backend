const express =require("express")
const postRouter = express.Router()
const postController = require("../controller/post.controller")
const multer = require("multer")
const upload = multer({storage:multer.memoryStorage()})

/* to create post
POST /api/post/
 */
postRouter.post("/",upload.single("image"),postController.createPostController)

module.exports=postRouter