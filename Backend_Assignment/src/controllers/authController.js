import { User } from "../models/User.js";
import { HttpError } from "../utils/httpError.js";
import { generateToken } from "../utils/token.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.validated.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new HttpError(409, "Email already exists");
  }

  const user = await User.create({ name, email, password, role: "viewer" });
  const token = generateToken(user._id);

  res.status(201).json({
    message: "User registered successfully",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status
    }
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.validated.body;

  const user = await User.findOne({ email });
  if (!user) {
    throw new HttpError(401, "Invalid email or password");
  }

  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new HttpError(401, "Invalid email or password");
  }

  if (user.status !== "active") {
    throw new HttpError(403, "Your account is inactive");
  }

  const token = generateToken(user._id);

  res.status(200).json({
    message: "Login successful",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status
    }
  });
});

export const getProfile = asyncHandler(async (req, res) => {
  res.status(200).json({
    user: req.user
  });
});
