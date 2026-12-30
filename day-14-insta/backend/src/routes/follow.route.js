const express = require("express")
const followRouter = express.Router()
const identifyUser = require("../middlewares/auth.middleware")
const followController = require("../controller/follow.controller")

/* 
POST /api/user/follow/:username [protected]
 */
followRouter.post("/follow/:username",identifyUser,followController.followUserController)

/* 
POST /api/user/unfollow/:username [portected]
 */
followRouter.post("/unfollow/:username",identifyUser,followController.unfollowUserController)


/*@routes PATCH /api/user/follow/request/:username
@description user can accept or reject the request with status 
 */
followRouter.patch("/follow/request/:username",identifyUser,followController.respondToRequest)


/* get follower  */
followRouter.get("/followers",identifyUser,followController.getAllFollowers)
followRouter.get("/following",identifyUser,followController.getAllFollowing)


module.exports = followRouter