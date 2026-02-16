// Load variabel .env dan mysql
require('dotenv').config();
let mysql = require('mysql')

let connection = mysql.createConnection({
    host : process.env.DB_HOST,
    user : process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
})

connection.connect(function(error){
    if(!!error) {
        console.log(error)
    } else {
        console.log('Connection Successfully')
    }
})

module.exports = connection