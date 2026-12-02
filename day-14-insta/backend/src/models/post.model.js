const mongoose = require("mongoose")

const postSchema = new mongoose.Schema({
    caption:{
        type:String,
        default:""
    },
    imgUrl:{
        type:String,
        required:[true,"imageUrl is required for creating post"],
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        require:[true,"user id required"]
    }
})

const postModel = mongoose.model("posts",postSchema)

module.exports = postModel