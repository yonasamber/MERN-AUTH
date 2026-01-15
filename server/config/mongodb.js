import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost/Customers");
    console.log("Database connected successfully!");
  } catch (err) {
    console.log("error connecting to mongoDB", err);
  }
};
export default connectDB;
