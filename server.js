const express = require('express')
const cors = require('cors');
const dotenv = require('dotenv')
const connectDb = require('./config/connection');
const contactRoutes = require('./routes/contact');

dotenv.config();

const PORT = 4000;


const app = express();

app.use(express.json());
app.use(cors())

app.use('/api',contactRoutes)

connectDb().then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server is Running at ${PORT}`);
    })
})