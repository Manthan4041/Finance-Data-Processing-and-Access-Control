import { env } from "../config/env.js";
import { User } from "../models/User.js";

export const seedAdminUser = async () => {
  if (!env.adminEmail || !env.adminPassword) return;

  const existingAdmin = await User.findOne({ email: env.adminEmail });
  if (existingAdmin) return;

  await User.create({
    name: env.adminName,
    email: env.adminEmail,
    password: env.adminPassword,
    role: "admin",
    status: "active"
  });
};
