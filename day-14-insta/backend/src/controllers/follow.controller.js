const followModel = require("../models/follow.model")
const userModel = require("../models/user.model")

/* 
POST /api/user/follow/:username
to follow user
 */
async function followUserController(req,res){
    const followerUsername = req.user.username
    const followeeUsername = req.params.username
    
    /* you cannot follow your self */
    if(followeeUsername == followerUsername){
        return res.status(401).json({
            message:"You cannot follow yourself"
        })
    }

    /* exist karta bhi hai ya nahi user */
    const isExist = await userModel.findOne({
        username:followeeUsername
    })

    if(!isExist){
        return res.status(409).json({
            message:"User not exist with this username"
        })
    }

    const isAlreadyFollow = await followModel.findOne({
        followee:followeeUsername,
        follower:followerUsername
    })

    if(isAlreadyFollow){
        return res.status(401).json({
            message:`You already follow the ${followeeUsername}`
        })
    }

    const followRecord = await followModel.create({
        followee:followeeUsername,
        follower:followerUsername
    })

    res.status(201).json({
        message:`You are now follow ${followeeUsername}`,
        followRecord
    })
    
    
    
}

/* 
POST /api/user/unfollow/:username
to unfollow user
 */
async function unfollowUserController(req,res){
    const followerUsername = req.user.username
    const followeeUsername = req.params.username

     if(followeeUsername == followerUsername){
        return res.status(401).json({
            message:"You cannot unfollow yourself"
        })
    }

    /* exist karta bhi hai ya nahi user */
    const isExist = await userModel.findOne({
        username:followeeUsername
    })

    if(!isExist){
        return res.status(409).json({
            message:"User not exist with this username"
        })
    }

    const isFollow = await followModel.findOne({
        followee:followeeUsername,
        follower:followerUsername
    })

    if(!isFollow){
        return res.status(401).json({
            message:`You are not following ${followeeUsername}`
        })
    }

    await followModel.findByIdAndDelete(isFollow._id)
    res.status(200).json({
        message:`You successfully unfollow ${followeeUsername} this user`
    })
    
}

module.exports = {
    followUserController,
    unfollowUserController
}