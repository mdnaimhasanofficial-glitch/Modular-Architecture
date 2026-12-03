import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    trim: true,
    lowercase: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
        trim: true,
    },
    image: {
        type: String,
    }
},
    {
        timestamps: true
    })
const User = mongoose.model('Users', UserSchema);
export default User;