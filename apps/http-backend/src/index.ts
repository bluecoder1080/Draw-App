import mongoose from "mongoose";
import app from "./app.js";
import { env } from "./config/env.js";

const port = env.port;
const mongoUri = env.mongoUri;

if (!mongoUri) {
  throw new Error("MONGO_URI is not defined in the environment");
}

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((error: unknown) => {
    console.error("MongoDB connection failed", error);
    process.exit(1);
  });
