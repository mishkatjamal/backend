const express=require("express")
const postRouter = express.Router()

const postController = require("../controllers/post.controller")
const postModel = require("../models/post.model")
const multer = require("multer")
const upload = multer({storage:multer.memoryStorage()})
const authMiddleware = require("../middlewares/auth.middleware")


/* 
POST /api/post/
 */
postRouter.post("/",upload.single("image"),authMiddleware,postController.createPostController)


/* 
GET /api/post/ 
 */
postRouter.get("/",authMiddleware,postController.getPostController)


/* 
GET /api/post/detail/:postid
 */
postRouter.get("/detail/:postId",authMiddleware,postController.getPostDetailController)


/*
@route POST /api/post/like/:postId
@description like a post
 */
postRouter.post("/like/:postId",authMiddleware,postController.likeController)

module.exports=postRouter