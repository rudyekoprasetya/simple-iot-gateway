// Load variabel .env
require('dotenv').config();
// insialisasi project express dan port 
const express = require('express')
const app = express()
const port = process.env.PORT
//import body parser
const bodyParser = require('body-parser')
app.use(bodyParser.urlencoded({extended:false}))
app.use(bodyParser.json())
//import cors 
const cors = require('cors')
app.use(cors())

//import router api iot gateway
const iotData = require('./routes/iot')
app.use('/api/iot', iotData)

// default route
app.get('/', (req, res) => {
    res.send('<h2>Hello World, this Simple IoT Gateway</h2>')
})

// running message 
app.listen(port, ()=> {
    console.log(`app running at http://localhost:${port}`)
})