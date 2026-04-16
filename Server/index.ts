import express from 'express';
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from 'dotenv';
import connectDB from './src/config/database'
import petRouter from './src/routes/pet.routes'

dotenv.config();

const app = express();


connectDB(); 

app.use(express.json());
app.use(bodyParser.json());

const corsOptions = {
    origin: ['http://localhost:5173'],
    optionsSuccessStatus: 200,
    methods: 'GET,POST,DELETE,PUT,PATCH',
    credentials: true,
};

app.use(cors(corsOptions));

app.use('/api', petRouter)

const port = process.env.PORT || 3001;
app.listen(port, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
});