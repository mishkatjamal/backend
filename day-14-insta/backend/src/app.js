const express =require("express")
const app = express()
const authRouter = require("./routes/auth.route")
const postRouter = require("./routes/post.route")
const cookieParser = require("cookie-parser")

app.use(express.json())
app.use(cookieParser())

/* auth */
app.use("/api/auth",authRouter)

/* post */
app.use("/api/post",postRouter)

module.exports = app