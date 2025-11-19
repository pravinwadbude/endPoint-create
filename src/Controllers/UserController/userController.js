import { mydb } from "../../Config/index.js";

export const getAllUsers = (req, res) => {
  mydb.query("SELECT * FROM users", (error, results) => {
    if (error) 
      return res.status(500).send("Error fetching users.");
    console.log("==++",res);
    console.log("==++",results);
    
    res.status(200).json(results);
  });
};
