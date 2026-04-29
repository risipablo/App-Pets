import express from 'express';
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from 'dotenv';
import connectDB from './src/config/database'
import petRouter from './src/routes/pet.routes'
import validateRouter from "./src/routes/validate.routes"
import authRouter from "./src/routes/auth.routes"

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
app.use('/api/auth', authRouter)
app.use('/api/auth', validateRouter)

const port = process.env.PORT || 3001;
app.listen(port, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
});