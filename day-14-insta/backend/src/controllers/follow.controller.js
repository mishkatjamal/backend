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
        return res.status(409).json({
            message:`Follow request already exists, status: ${isAlreadyFollow.status}`
        })
    }

    const followRecord = await followModel.create({
        followee:followeeUsername,
        follower:followerUsername
    })

    res.status(201).json({
        message:`Follow request sent to ${followeeUsername}`,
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

/*
@routes PATCH /api/user/follow/request/:username 
 */
async function respondToFollowRequestController(req,res){
    const followeeUsername = req.user.username
    const followerUsername = req.params.username
    const {status} = req.body

    if(status !=="accepted" && status !== "rejected"){
        return res.status(400).json({
            message:"Request must be accepted or rejected"
        })
    }

   
    const followRecord = await followModel.findOne({
        follower:followerUsername,
        followee:followeeUsername
    })


    if(!followRecord){
        return res.status(404).json({
            message:"page not found"
        })
    }
     if(followRecord.status !== "pending"){
    return res.status(409).json({
        message:`Request is already ${followRecord.status}`
    })
}
    followRecord.status = status
    await followRecord.save()

    res.status(200).json({
        message:`Request ${status}`,
        followRecord
    })

}

module.exports = {
    followUserController,
    unfollowUserController,
    respondToFollowRequestController
}