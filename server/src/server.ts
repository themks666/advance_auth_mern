import express, {type Express} from 'express';
import {connectDb} from "./lib/connectDB.js";
import {config} from "dotenv";

config()
const app: Express = express()

app.get('/', (req: express.Request, res: express.Response) => {
    res.send('Welcome to my app');
})
app.get("/login", (req: express.Request, res:express.Response)=>{
    res.send("<h1>THis is Loign page of the app</h1>")
})
app.listen(3000, () => {
    connectDb().then(()=>{
        console.log("connected to the database ")
    }).catch((e)=>{
        console.log(e)
    })
    console.log('Server running on port 3000');
})