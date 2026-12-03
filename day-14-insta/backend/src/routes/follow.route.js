const express=require("express")
const followRouter = express.Router()
const followController = require("../controllers/follow.controller")
const identifyUser = require("../middlewares/auth.middleware")


/* 
POST /api/user/follow/:username
to follow user
 */
followRouter.post("/follow/:username",identifyUser,followController.followUserController)

/* 
POST /api/user/unfollow/:username
to unfollow user
 */
followRouter.post("/unfollow/:username",identifyUser,followController.unfollowUserController)


module.exports=followRouter