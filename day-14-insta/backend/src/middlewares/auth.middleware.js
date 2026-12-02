const jwt = require("jsonwebtoken")

async function identifyUser(req, res, next) {
  const token = req.cookies.token;

  /* check karo token hai ya nahi */
  if (!token) {
    return res.status(401).json({
      message: "unauthorized user",
    });
  }
  let decoded = null;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    res.status(401).json({
      message: "unauthorized user",
    });
  }

  req.user = decoded;

  next();
}


module.exports=identifyUser