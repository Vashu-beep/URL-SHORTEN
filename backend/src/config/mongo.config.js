import mongoose from "mongoose";
import { configDotenv } from "dotenv";
configDotenv()
console.log(process.env.MONGO_URI);

const connectDB = async () => {
  try {
    console.log("DB : " , process.env.MONGO_URI  )
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;