const express=require("express")
const authRouter = express.Router()
const authController = require("../controller/auth.controller")
const identifyUser = require("../middlewares/auth.middleware")
/* 
POST /api/auth/register
 */
authRouter.post("/register",authController.registerUserController)


/* 
POST /api/auth/login
 */
authRouter.post("/login",authController.loginUserController)

/* GET /api/auth/get-me 
*/
authRouter.get("/get-me",identifyUser,authController.getMe)


module.exports=authRouter