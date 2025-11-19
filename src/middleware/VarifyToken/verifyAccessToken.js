import jwt from "jsonwebtoken";

export const verifyAccessToken = (req, res, next) => {
  let token = req.cookies?.accessToken;

  if (!token) {
    return res
      .status(401)
      .json({ message: "Unauthorized: please login again" });
  }

  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userItem = decoded;

    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res
        .status(401)
        .json({ message: "Token expired- verifyAccessToken wala" });
    } else {
      return res
        .status(401)
        .json({ message: "Invalid token- verifyAccessToken wala" });
    }
  }
};