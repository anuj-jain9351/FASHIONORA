
import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "./models/userModel.js";

dotenv.config();

const makeAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = process.env.ADMIN_EMAIL?.toLowerCase().trim();

    if (!email) {
      throw new Error("ADMIN_EMAIL is missing in .env");
    }

    const user = await User.findOneAndUpdate(
      { email },
      { $set: { role: "admin" } },
      { new: true }
    );

    if (!user) {
      throw new Error(
        "User not found. Please register this email first."
      );
    }

    console.log("Admin role assigned successfully!");
    console.log("Admin Email:", user.email);
    console.log("Role:", user.role);

  } catch (error) {
    console.error("Admin creation failed:", error.message);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
};

makeAdmin();
