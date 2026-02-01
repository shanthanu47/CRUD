import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    console.error("MONGO_URI is undefined. Check .env file.");
    process.exit(1);
}

console.log("Attempting to connect to MongoDB...");

try {
    await mongoose.connect(MONGO_URI);
    console.log("Successfully connected to MongoDB!");

    // Check connection state
    console.log("Connection State:", mongoose.connection.readyState);
    // 0: disconnected, 1: connected, 2: connecting, 3: disconnecting

    if (mongoose.connection.readyState === 1) {
        console.log("Connection is active.");

        // Try to perform a lightweight operation
        const admin = new mongoose.mongo.Admin(mongoose.connection.db);
        const buildInfo = await admin.buildInfo();
        console.log("MongoDB Version:", buildInfo.version);
    }

    await mongoose.disconnect();
    console.log("Disconnected gracefully.");

} catch (error) {
    console.error("Database connection failed:", error.message);
    if (error.cause) console.error("Cause:", error.cause);
}
