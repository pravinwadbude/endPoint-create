import jwt from "jsonwebtoken";

export const verifyRefreshToken = async (req, res, next) => {
    const token = req.cookies?.refreshToken;
  try {
    const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    req.userItem = decoded; 
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(403).json({ message: "Refresh token expired" });
    } else {
      return res.status(403).json({ message: "Invalid refresh token - please login again" });
    }
  }
};