const express = require("express")
const app = express()
const authRouter = require("../src/routes/user.route")
const postRouter = require("../src/routes/post.route")
const cookieParser = require("cookie-parser")


app.use(express.json())
app.use(cookieParser())

/* auth */
app.use("/api/auth",authRouter)

/* post */
app.use("/api/post",postRouter)


module.exports=app