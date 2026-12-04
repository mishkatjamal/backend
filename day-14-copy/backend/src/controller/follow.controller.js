const userModel = require("../models/user.model")
const followModel = require("../models/follow.model")

/* 
POST /api/user/follow/:username [protected]
 */
async function followUserController(req,res){
    const followeeUsername = req.user.username
    const followerUsername = req.params.username

    /* 
    @check is user exist which you want to follow
     */
    const isExist = await userModel.findOne({
        username:followerUsername
    })
    
    if(!isExist){
        return res.status(401).json({
            message:`user not exists with this ${followerUsername} user name`
        })
    }

    /*
    @check user can not follow it self 
     */
    if(followeeUsername ==followerUsername){
        return res.status(401).json({
            message:"You cannot follow user self"
        })
    }


    /* 
    @check is already follow?
     */
    const isAlreadyFollow = await followModel.findOne({
        followee:followeeUsername,
        follower:followerUsername
    })

    if(isAlreadyFollow){
        return res.status(200).json({
            message:`You already follow ${followerUsername}`
        })
    }

    /* 
    @create egde collection for follower and followee
     */
    const follow = await followModel.create({
        followee:followeeUsername,
        follower:followerUsername
    })

    res.status(201).json({
        message:`Now you are following ${followerUsername}`,
        follow
    })

}


/*
POST /api/user/unfollow/:username [protected] 
 */
async function unfollowUserController(req,res) {
        const followeeUsername = req.user.username
    const unfollowerUsername = req.params.username

    /* 
    @check is user exist which you want to follow
     */
    const isExist = await userModel.findOne({
        username:unfollowerUsername
    })
    
    if(!isExist){
        return res.status(401).json({
            message:`user not exists with this ${unfollowerUsername} username`
        })
    }

    /*
    @check user can not unfollow it self 
     */
    if(followeeUsername == unfollowerUsername){
        return res.status(401).json({
            message:"You cannot unfollow user self"
        })
    }


    /* 
    @check is already follow?
     */
    const isAlreadyFollow = await followModel.findOne({
        followee:followeeUsername,
        follower:unfollowerUsername
    })

    if(!isAlreadyFollow){
        return res.status(409).json({
            message:`You are not following  ${unfollowerUsername}`
        })
    }

    await followModel.findByIdAndDelete(isAlreadyFollow._id)
    res.status(200).json({
        message:`successfullu unfollow ${unfollowerUsername} this user`
    })

}

module.exports = {
    followUserController,
    unfollowUserController
}