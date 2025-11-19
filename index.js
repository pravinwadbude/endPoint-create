import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

import userRoutes from "./src/Routes/UserRoutes/usersRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api", userRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to world - API is running");
});

const PORT = process.env.PORT || 5500;
app.listen(PORT, () => console.log(`Server running on port:- ${PORT}`));
