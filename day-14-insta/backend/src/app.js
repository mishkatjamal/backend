const express = require("express")
const app = express()
const cors = require("cors")
const authRouter = require("../src/routes/user.route")
const postRouter = require("../src/routes/post.route")
const cookieParser = require("cookie-parser")
const followRouter = require("../src/routes/follow.route")


app.use(express.json())
app.use(cookieParser())
app.use(cors({
    credentials:true,
    origin:"http://localhost:5173"
}))

/* auth */
app.use("/api/auth",authRouter)

/* post */
app.use("/api/post",postRouter)

/* follow */
app.use("/api/user",followRouter)

module.exports=app