import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { User } from "../models/User.js";
import { HttpError } from "../utils/httpError.js";
import { asyncHandler } from "./asyncHandler.js";

export const protect = asyncHandler(async (req, _res, next) => {
  const tokenHeader = req.headers.authorization || "";
  const token = tokenHeader.startsWith("Bearer ") ? tokenHeader.split(" ")[1] : null;

  if (!token) {
    throw new HttpError(401, "Authentication token is missing");
  }

  let decoded;
  try {
    decoded = jwt.verify(token, env.jwtSecret);
  } catch {
    throw new HttpError(401, "Invalid or expired token");
  }

  const user = await User.findById(decoded.userId).select("-password");
  if (!user) {
    throw new HttpError(401, "User does not exist");
  }

  if (user.status !== "active") {
    throw new HttpError(403, "User is inactive");
  }

  req.user = user;
  next();
});

export const allowRoles = (...roles) => (req, _res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    throw new HttpError(403, "You do not have permission for this action");
  }
  next();
};
