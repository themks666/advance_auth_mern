import * as mongoose from "mongoose";
import type {Mongoose} from "mongoose";

export const connectDb: () => Promise<void> = async()=>{
    try {
    const response: Mongoose = await mongoose.connect(process.env.DATABASE_URL!)
    }catch (e) {
        console.log("this is the error in connecting into the database: \n", e)
    }
}