import { User } from "../models/User.js";
import { HttpError } from "../utils/httpError.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

export const createUserByAdmin = asyncHandler(async (req, res) => {
  const { name, email, password, role = "viewer", status = "active" } = req.validated.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new HttpError(409, "Email already exists");
  }

  const user = await User.create({ name, email, password, role, status });

  res.status(201).json({
    message: "User created",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status
    }
  });
});

export const getUsers = asyncHandler(async (_req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.status(200).json({ users });
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) {
    throw new HttpError(404, "User not found");
  }
  res.status(200).json({ user });
});

export const updateUserById = asyncHandler(async (req, res) => {
  const updatePayload = req.validated.body;

  const user = await User.findById(req.params.id);
  if (!user) {
    throw new HttpError(404, "User not found");
  }

  if (updatePayload.name) user.name = updatePayload.name;
  if (updatePayload.role) user.role = updatePayload.role;
  if (updatePayload.status) user.status = updatePayload.status;

  await user.save();

  res.status(200).json({
    message: "User updated",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status
    }
  });
});
