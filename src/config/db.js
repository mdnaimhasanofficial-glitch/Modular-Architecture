import mongoose from "mongoose";

const connectDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected successfully!")
    }
    catch (err) {
        console.log(err)

    }
}


export default connectDatabase;