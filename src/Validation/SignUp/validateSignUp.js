import { regexPatterns } from "../../Helper/index.js";

export const validateUserSignUP = ({ name, email, phoneNumber, password }) => {
  if (!name || !email || !phoneNumber || !password) {
    return "All fields (except address) are required.";
  } else if (!name || name.trim() === "") {
    return "Name cannot be blank.";
  } else if (!regexPatterns.name.test(name)) {
    return "Name must contain only alphabets."
  } else if (!email || email.trim() === "") {
    return "Email cannot be blank.";
  } else if (email.trim() === "" || !regexPatterns.email.test(email)) {
    return "Invalid email format.";
  } else if (!phoneNumber || phoneNumber.trim() === "") {
    return "Phone number cannot be blank.";
  } else if (!regexPatterns.phoneNumber.test(phoneNumber)) {
    return "Phone number must be 10 digits.";
  } else if (!password || password.trim() === "") {
    return "Password cannot be blank.";
  } else if (!regexPatterns.password.test(password)) {
    return "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.";
  } else {
    return null;
  }
}
