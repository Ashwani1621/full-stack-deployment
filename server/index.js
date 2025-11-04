import express from 'express';
import dotenv from 'dotenv'
import cors from 'cors'

dotenv.config()
const PORT = process.env.PORT || 3000

const app = express()
app.use(express.json())
app.use(cors())

app.get("/api/message", (req, res)=> {
    res.json({message: "hello Shreyeshi"})  
})

app.listen(PORT , ()=> {
    console.log(`Server starting on port ${PORT}`)
})