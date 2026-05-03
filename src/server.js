const express = require('express')
const router = require('./routes/routes')
require('dotenv').config()

const port = process.env.PORT
const app = express()

app.use(express.json())
app.use(router)
app.listen(port, ()=> {
    console.log(`Servidor rodando na porta: ${port} 🚀`)
})

