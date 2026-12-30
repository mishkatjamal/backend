const userModel = require("../models/user.model")
const followModel = require("../models/follow.model")

/* 
POST /api/user/follow/:username [protected]
 */
async function followUserController(req,res){
    const followeeUsername = req.params.username
    const followerUsername = req.user.username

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

/* 
@routes PATCH /api/user/follow/request/:username
@description user can accept or reject the request with status 
 
 */
async function respondToRequest(req,res){

    const followeeUsername = req.user.username
    const followerUsername = req.params.username
    const {status} = req.body

    /*@check 
     */
    if(status !== "accepted" && status !== "rejected"){
        return res.status(401).json({
            message:"Request must be accepted or rejected"
        })
    }

    const followRecord = await followModel.findOne({
        follower:followerUsername,
        followee:followeeUsername
    })

    /* @check */
    if(!followRecord){
        return res.status(404).json({
            message:"User not found"
        })
    }

    followRecord.status = status
    await followRecord.save()
    
    res.status(200).json({
        message:`Request ${status}`,
        followRecord

    })
}


/* all followers jisse main follow karta hu  */
async function getAllFollowers(req,res){
    const user = req.user.username
    
    const followers = await followModel.find({
        follower:user,
        status:"accepted"
    })
    
    const username = followers.map(i=>i.followee)

     const following = await userModel.find({
        username: { $in: username }
    }).select("username bio profileImage")

    res.status(200).json({
        message:"all follwer fetch succussfully",
        count:following.length,
        following
    })
}

/* all following jo mujhe follow kar te hai  */
async function getAllFollowing(req,res){
    const records = await followModel.find({
        followee: req.user.username,   // followee = main
        status: "accepted"
    })

    const usernames = records.map(r => r.follower)

    const following = await userModel.find({
        username: { $in: usernames }
    }).select("username bio profileImage")
    

    res.status(200).json({
        message:"all following successfully",
        following,
        count:following.length
    })
}


module.exports = {
    followUserController,
    unfollowUserController,
    respondToRequest,
    getAllFollowers,
    getAllFollowing
}