import mongoose from "mongoose";
const connectDB = async () => {
    mongoose.connection.on("connected", () => console.log("Database connected successfully"));
    await mongoose.connect(`${process.env.MONGODB_URI}`, { dbName: 'medlinkplus' })
        .then(() => console.log("DB Connected"))
        .catch((err) => console.error("DB Connection Error:", err));
}
export default connectDB