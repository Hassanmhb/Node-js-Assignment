import mongoose from "mongoose";

export const connectdb = async () => {
    const url = process.env.DATABASE_URL
  try {
   const res = await mongoose.connect(url);
    console.log("MongoDB Connected");
  } catch (error) {
    console.log(error.message);
  }
};
