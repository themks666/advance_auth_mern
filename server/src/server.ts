import {connectDb} from "./lib/connectDB.js";
import * as http from "node:http";
import {app} from "./app.js";

const serverStart: () => Promise<void> = async () => {
    try {
        await connectDb()
        console.log("database has been connected...")
        const server = http.createServer(app)
        server.listen(process.env.PORT || 3000, () => {
            console.log("server running successfully on port 3000")
        })
    } catch (e) {
        console.log("Server Connection Error:", e)
    }
}

serverStart().catch((e)=>{
    console.log(e.message)
    process.exit(1)
})