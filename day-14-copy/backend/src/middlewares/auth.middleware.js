const jwt = require("jsonwebtoken")

async function identifyUser(req,res,next){
      /* token  */
    
        const token = req.cookies.token
        if(!token){
          return res.status(401).json({
            message:"unauthorized token"
          })
        }
    
        let decoded = null
    
        try {
          decoded = jwt.verify(token,process.env.JWT_SECRET)
        } catch (err) {
          return res.status(401).json({
            message:"unauthorized user"
          })
        }
    
        req.user= decoded

        next()
}

module.exports = identifyUser