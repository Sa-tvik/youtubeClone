// require('dotenv').config({path: './env'})
import dotenv from 'dotenv'
import mongoose from "mongoose"
import {DB_NAME} from "./constants.js"
import connectDB from "./db/index.js"
import express from 'express'

dotenv.config({
    path: './env'
})

connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000)
    console.log(`Sever is running at port: ${process.env.PORT}`);[]
})
.catch((err) => {
    console.log("Mongodb connection failed", err);
    
})

const app = express()

export { app }





// import express from "express"

// const app = express()

// ( async () => {
//     try{
//         mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
//         app.on("error", () => {
//             console.log("error", error);
//             throw error
//         })

//         app.listen(process.env.PORT, () => {
//             console.log(`App is listening on port ${process.env.PORT}`)
//         })
//     } catch(error){
//         console.error("ERROR", error)
//     }
// })()










