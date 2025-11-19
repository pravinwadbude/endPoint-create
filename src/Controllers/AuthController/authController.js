import bcrypt from "bcrypt";

import { mydb } from "../../Config/index.js";
import {
  validateUserSignIN,
  validateUserSignUP,
} from "../../Validation/index.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../../Helper/token/index.js";
import { setAuthCookies } from "../../Utils/index.js";

// ======================================================================
// POST: Create a new user (SIGN UP)
// =====================================================================
export const handleUserSignup = async (req, res) => {
  const { name, email, phoneNumber, address, password } = req.body;
  const validationError = validateUserSignUP({
    name,
    email,
    phoneNumber,
    password,
  });

  if (validationError) return res.status(400).send(validationError);

  try {
    const hashedPassword = await bcrypt.hash(password, 3);
    const sql =
      "INSERT INTO users (name, email, phoneNumber, address, password) VALUES (?, ?, ?, ?, ?)";
    const valuesArray = [name, email, phoneNumber, address, hashedPassword];

    mydb.query(sql, valuesArray, (error, result) => {
      if (error) return res.status(400).send("Email id already exist.");

      const payload = { id: result.insertId, name, email };
      const accessToken = generateAccessToken(payload);
      const refreshToken = generateRefreshToken(payload);

      setAuthCookies(res, accessToken, refreshToken);

      res.status(201).json({
        message: "User added successfully.",
        payload,
        accessToken,
        refreshToken,
      });
    });
  } catch (error) {
    res.status(500).send("++Internal code Error.");
  }
};

// ======================================================================
// POST: Sign in user (SIGN IN)
// ======================================================================
export const handleUserSignin = (req, res) => {
  const { email, password } = req.body;
  const error = validateUserSignIN({ email, password });

  if (error) return res.status(400).send(error);

  const sqlQuery = "SELECT * FROM users WHERE email = ?";
  mydb.query(sqlQuery, [email], async (err, result) => {
    if (err) return res.status(500).send("++Database error.++");
    if (result.length === 0)
      return res.status(401).send("Invalid email or password.");

    const user = result[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) return res.status(401).send("Invalid password.");

    const payload = { id: user.id, name: user.name, email: user.email };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    setAuthCookies(res, accessToken, refreshToken);

    return res.status(200).json({
      message: "Login successful",
      user: payload,
      accessToken,
      refreshToken,
    });
  });
};

// ======================================================================
// POST: LOGOUT
// =====================================================================
export const logout = (req, res) => {
  try {
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");

    return res
      .status(200)
      .json({ message: "Logout successful. Tokens cleared." });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Logout failed", error: error.message });
  }
};
