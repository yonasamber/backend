import express from "express";
import notesRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";

import dotenv from "dotenv"
import rateLimiter from "./middleware/rateLimitter.js";

dotenv.config()


const app = express()



const port = process.env.PORT || 5000

app.use(express.json())
//app.use(rateLimiter)

app.use((req,res,next)=>{
    next()
})
app.use("/api/notes", notesRoutes)

connectDB().then(()=>{

    app.listen(port,()=>{
        console.log("server is running on port ", port)
    })
})



