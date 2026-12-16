const userModel = require("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
/* 
register user controller
POST /api/auth/register 
*/
async function registerUserController(req,res){
    const {username,email,password} = req.body

    /* 
    check kare ge kahi user pehle se to register nahi hai
     */
    const isExists = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })
    /* 
    if me check kar ke yahi se retuen kardo
     */
    if(isExists){
        return res.status(401).json({
            message:(isExists.username==username?"username alredy exist try another username": "email is alredy register try another email")
        })
    }

    /*
    convert password in to hash brcypt (password,10) 
     */
    const hash = await bcrypt.hash(password,10)
    /* is hash ko pass me save karwa dege */

    const user =await userModel.create({
        username,email,password:hash
    })

    /* token create kar ke set kardo cookies me */
    const token =jwt.sign({
        id:user._id,
        username:user.username
    },
    process.env.JWT_SECRET,{expiresIn:"1d"}
)
/* cookies */
res.cookie("token",token)


    res.status(200).json({
        message:"user register successfully",
        user:{
            username:user.username,
            email:user.email
        }
    })
}

/*
login user controller
POST /api/auth/login 
 */
async function loginUserController(req,res){
    const {username,email,password} = req.body

    const user = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    }).select("+password")

    /* check karege registe kiya hai ya nahi */
    if(!user){
        return res.status(409).json({
            message:"user not register"
        })
    }

    const isPassword =await bcrypt.compare(password,user.password)

    /* check karo password sahi hai yanahi */
    if(!isPassword){
        return res.status(409).json({
            message:"invalid password"
        })
    }

    /* token create karo agar sab sahi hai to */
    const token =jwt.sign({
        id:user._id,
        username:user.username
    },
    process.env.JWT_SECRET,
    {expiresIn:"1d"}
)

/* cookies me set karna hai */
res.cookie("token",token)

res.status(200).json({
    message:"user login successfully",
    user:{
        username:user.username,
        email:user.email
    }
})

}


/*
get me 
GET /api/auth/get-me
 */

async function getMe(req,res){
    const userId = req.user.id

    const user = await userModel.findById(userId)

    res.status(200).json({
        message:"fetch details successfully",
        user:{
            username:user.username,
            email:user.email,
            bio:user.bio,
            profileImage:user.profileImage
        }
    })
}


module.exports={
    registerUserController,
    loginUserController,
    getMe
}