const express=require("express")
const postRouter = express.Router()
const postController = require("../controllers/post.controller")
const postModel = require("../models/post.model")
const multer = require("multer")
const upload = multer({storage:multer.memoryStorage()})

/* 
POST /api/post/
 */
postRouter.post("/",upload.single("image"),postController.createPostController)


module.exports=postRouter