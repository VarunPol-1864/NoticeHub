import config from "./config.js";
import mongoose from "mongoose";
const connectDb = async () => {
  try {
    await mongoose.connect(config.MONGO_URI);
    console.log("Connected to MongoDB.");
  } catch (err) {
    console.log("Failed connecting to MOngoDB", err);
  }
};

export default connectDb;
