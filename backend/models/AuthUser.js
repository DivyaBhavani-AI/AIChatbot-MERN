import mongoose from "mongoose";

const AuthUserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    password: { type: String, required: true }
});

const AuthUserModel = mongoose.model("authuser", AuthUserSchema);
export default AuthUserModel;