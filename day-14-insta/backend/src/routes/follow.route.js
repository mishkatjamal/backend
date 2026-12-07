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


module.exports = followRouter