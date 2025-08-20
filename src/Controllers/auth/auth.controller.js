/* eslint-disable no-undef */
import bcrypt from "bcrypt";
import db from "../../Models/index.js"; // Sequelize models index
import { successResponse, errorResponse } from "../../Helpers/responce.js";

const User = db.users; // adjust to your user model name

// 🔹 Signup Controller
export const signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // check if user exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return errorResponse(res, "Email already registered", 400);
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "user",
    });

    return successResponse(res, "User created successfully", {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    }, 201);
  } catch (err) {
    console.error("Signup error:", err);
    return errorResponse(res, "Internal Server Error", 500, err.message);
  }
};
