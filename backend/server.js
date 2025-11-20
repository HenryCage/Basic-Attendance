import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config();

const port = process.env.port;
import approutes from './route/approutes.js'


const app = express()
app.use(express.json())
app.use(cors(
  {
    origin: 'http://localhost:5173',
    credentials: true
  }
))

import dbConnect from './lib/dbConnect.js';
dbConnect()


app.use('/api', approutes)

app.listen(port, () => {
  console.log('Connected on port ' + port);
})

