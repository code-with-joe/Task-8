const express = require('express')
const app = express()
const dbConnection = require('./db/d')
const userRoute = require('./router/userRoutes')
const PORT = 3000;

app.use(express.json())

// db connect
dbConnection()

app.use("/users", userRoute)

app.listen(PORT, () => {
    console.log("server running");
})