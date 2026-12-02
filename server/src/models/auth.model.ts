import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique: true
    },
    password:{
        type:String,
        required:true,
    },
    isEmailVerified:{
        type:Boolean,
        required:true,
        defauilt:false
    },
    username:{
        type:String,
        required:true,
        unique: true
    },
}, { timestamps: true})

export const UserModel: Model<typeof userSchema> = mongoose.model("User", userSchema)
const name = 34