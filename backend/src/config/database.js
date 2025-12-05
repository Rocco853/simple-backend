import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect
        (`${process.env.MONGODB_URI}`);
        console.log('Connected to db');
    } catch (error) {
        console.log('DB connection failed', error);
        process.exit(1);
    }
}