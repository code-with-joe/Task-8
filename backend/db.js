const mongoose = require('mongoose')

const URL = 'mongodb://localhost:27017/task8'

function dbConnection() {
    mongoose.connect(URL).then(() =>
        console.log('connected to db')

    ).catch(err => console.log('Connection not establish:', err))
}

module.exports = dbConnection