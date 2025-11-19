import { generateAccessToken } from "../../Helper/token/index.js";

export const refreshAccessToken = (req, res) => {
  try {
    const user = req.userItem;

    const newAccessToken = generateAccessToken({
      id: user.id,
      email: user.email,
    });

    res.cookie("accessToken", newAccessToken, {});
    return res.status(200).json({ accessToken: newAccessToken });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error generating new access token" });
  }
};
