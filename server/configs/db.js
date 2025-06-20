import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config();

const connnectDB = async () => {
  try {
    mongoose.connection.on("connected", () =>
      console.log("Database Connected")
    );
    await mongoose.connect(`${process.env.MONGODB_URI}/greencart`)
  } catch (error) {
    console.error(error.message);
  }
};
export default connnectDB;
