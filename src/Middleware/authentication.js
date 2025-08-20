/* eslint-disable no-unused-vars */
import jwt from "jsonwebtoken";
import config from "config";
import { errorResponse } from "../Helpers/responce";
import { users } from "../Models";
import { getOne } from "../commanFunctions/crud.funcs";

/**
 * Generate JWT Token
 */
export const generateUserToken = (data) => {
  try {
    const token = jwt.sign(
      {
        userId: data.userId,
        email: data.email,
        role: data.role, // 'admin' | 'user'
      },
      config.get("JWT_SECRET"),
      { expiresIn: "7d" }
    );
    return `Bearer ${token}`;
  } catch (error) {
    return error;
  }
};

/**
 * Verify JWT Token Middleware
 */
export const verifyToken = async (req, res, next) => {
  try {
    const bearerHeader = req.headers["authorization"];
    if (!bearerHeader) {
      return errorResponse(
        req,
        res,
        "Token missing",
        "Please provide authentication token",
        401
      );
    }

    const parts = bearerHeader.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer") {
      return errorResponse(
        req,
        res,
        "Invalid Token Format",
        "Bearer token required",
        401
      );
    }

    const bearerToken = parts[1];
    jwt.verify(bearerToken, config.get("JWT_SECRET"), async (err, decoded) => {
      if (err) {
        return errorResponse(
          req,
          res,
          "Failed to authenticate",
          "Invalid JWT token",
          403
        );
      }

      const filter = { userId: decoded.userId, email: decoded.email };
      const user = await getOne(users, filter);

      if (!user) {
        return errorResponse(
          req,
          res,
          "Authentication failed",
          "User not found",
          403
        );
      }

      req.user = user;
      next();
    });
  } catch (error) {
    return errorResponse(req, res, "Server Error", error.message, 500);
  }
};

/**
 * Role-based Authorization Middleware
 */
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return errorResponse(
        req,
        res,
        "Access Denied",
        "You are not authorized to perform this action",
        403
      );
    }
    next();
  };
};