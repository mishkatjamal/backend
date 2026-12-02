const express =require("express")
const postRouter = express.Router()
const postController = require("../controller/post.controller")
const multer = require("multer")
const upload = multer({storage:multer.memoryStorage()})

/* to create post
POST /api/post/
 */
postRouter.post("/",upload.single("image"),postController.createPostController)

/* to get all user post  [protected]
GET /api/post/
 */
postRouter.get("/",postController.getPostController)

/* to get specific post [protected]
GET /api/post/detail/:postId
 */
postRouter.get("/detail/:postId",postController.getPostDetailController)


module.exports=postRouter