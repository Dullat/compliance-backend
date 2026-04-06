import "dotenv/config";
import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDb...");
  } catch (err) {
    console.log("MongoDb connection failed...", err);
    process.exit(1); // stop the node and tells OS that error occured
  }
};

export default connectDb;
