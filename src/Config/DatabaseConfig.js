import mysql from "mysql2";

export const mydb = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "12345",
  database: "myprojectdb",
});

  // host: process.env.DB_HOST,
  // user: process.env.DB_USER,
  // password: process.env.DB_PASSWORD,
  // database: process.env.DB_NAME,

mydb.connect((error) => {
  if (error) {
    console.error("Database connection failed hua:", error);
    return;
  }
  console.log("succeessfully Connected ho gya MySQL database se.");
});

export default mydb;