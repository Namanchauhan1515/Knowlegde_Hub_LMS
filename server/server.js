import express from 'express'
import cors from 'cors'
import dotenv from "dotenv"
import connectDB from './configs/mongodb.js';

dotenv.config();
const app = express()

await connectDB()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static("public"))
app.use(cookieParser());

app.get('/' , (req,res)=>res.send("API Working"))

const PORT = process.env.PORT || 5000

app.listen(PORT ,(req,res)=>{
    console.log(`server is running  on ${PORT}`)
})
export default app