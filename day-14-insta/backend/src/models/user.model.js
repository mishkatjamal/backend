const mongoose=require("mongoose")

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        unique:[true,"username is alredy exist try another username"],
        required:true
    },
    email:{
        type:String,
        unique:[true,"email is alredy exist try another email"],
        required:true
    },
    password:{
        type:String,
        required:true,
        select:false
    }
})

const userModel = mongoose.model("users",userSchema)

module.exports = userModel