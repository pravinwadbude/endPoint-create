import { regexPatterns } from "../../Helper/index.js";

export const validateUserSignIN = ({ email, password }) => {
  if (!email || email.trim() === '') {
    return "Email cannot be blank.";
  } else if (!regexPatterns.email.test(email)) {
    return "Invalid email format.";
  } else if (!password || password.trim() === '') {
    return "Password cannot be blank.";
  }
  return null; 
}
