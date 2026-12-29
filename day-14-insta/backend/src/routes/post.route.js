const express =require("express")
const postRouter = express.Router()
const postController = require("../controller/post.controller")
const multer = require("multer")
const upload = multer({storage:multer.memoryStorage()})
const authMiddleware = require("../middlewares/auth.middleware")
const { post } = require("../app")


/* to create post
POST /api/post/
 */
postRouter.post("/",upload.single("image"),authMiddleware,postController.createPostController)

/* to get all user post  [protected]
GET /api/post/
 */
postRouter.get("/",authMiddleware,postController.getPostController)

/* to get specific post [protected]
GET /api/post/detail/:postId
 */
postRouter.get("/detail/:postId",authMiddleware,postController.getPostDetailController)


/*
@route POST /api/post/like/:postId
@description like a post
 */
postRouter.post("/like/:postId",authMiddleware,postController.likePostController)
/* unlike  */
postRouter.post("/unlike/:postId",authMiddleware,postController.unLikePostController)

/* @routes /api/post/feed 
@description to get all post
*/

postRouter.get("/feed",authMiddleware,postController.getAllFeeds)

module.exports=postRouter