require('dotenv').config()

const express = require('express')
const sequelize = require('./db')
const models = require('./models/models.js')
const cors = require('cors')
const fileUpload = require("express-fileupload")
const router = require('./routes/router.js')
const PORT = process.env.PORT || 5000
const path = require('path')

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(fileUpload({}))
app.use(express.static(path.resolve(__dirname, 'static')))
app.use('/static', express.static(path.resolve(__dirname, 'static')))
app.use('/api',router)

const start = async () => {
    try{
        await sequelize.authenticate()
        await sequelize.sync()
        app.listen(PORT, () => console.log('Server started on port: ' + PORT))
    } catch(e){
        console.log(e)
    }
}

start()