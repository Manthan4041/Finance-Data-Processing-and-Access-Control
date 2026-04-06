import app from "./app.js";
import { connectDB } from "./config/db.js";
import { env } from "./config/env.js";
import { seedAdminUser } from "./services/seedService.js";

const startServer = async () => {
  try {
    if (!env.jwtSecret) {
      throw new Error("JWT_SECRET is missing in environment");
    }

    await connectDB();
    await seedAdminUser();

    app.listen(env.port, () => {
      console.log(`Server running on port ${env.port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
