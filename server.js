import express from "express"
import { dbconnect } from "./src/config/dbconnect.js"
import todoRoute from './src/route/todoroute.js'

 

const app = express()

const port = 9002
app.use(express.json())
app.use('/', todoRoute)



dbconnect()

app.listen(port, () => {
    console.log("Server is Running at 9002 ");

})
