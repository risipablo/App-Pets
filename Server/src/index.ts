import express from 'express';
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from 'dotenv';
import connectDB from './config/database'
import petRouter from './routes/pet.routes'
import enfermedadRouter from './routes/enfermedad.routes'
import historalRouter from './routes/historial.routes'
import gastoRouter from './routes/expense.routes'
import eventoRouter from './routes/evento.routes'
import dashboardRouter from "./routes/dashboard.routes";
import alimentacionRouter from './routes/alimentacion.routes'
import lugarRouter from './routes/place.routes'
import userRouter from './routes/user.routes'
import validateRouter from "./routes/validate.routes"
import healthRouter from "./routes/health.routes"
import authRouter from "./routes/auth.routes"

dotenv.config();

const app = express();


connectDB(); 

app.use(express.json());
app.use(bodyParser.json());

const corsOptions = {
    origin: ['http://localhost:5173','https://app-mascotas-o8ki.onrender.com','https://app-pets-three.vercel.app'],
    optionsSuccessStatus: 200,
    methods: 'GET,POST,DELETE,PUT,PATCH',
    credentials: true,
};

app.use(cors(corsOptions));

app.use('/api', petRouter)
app.use('/api/pet', enfermedadRouter)
app.use('/api/pet', historalRouter);
app.use('/api/pet', gastoRouter);
app.use('/api/pet', eventoRouter);
app.use('/api/pet', alimentacionRouter);
app.use('/api/pet', lugarRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/auth', authRouter)
app.use('/api/user', userRouter);
app.use('/api/auth', validateRouter)
app.use('/api/auth', healthRouter)


const port = process.env.PORT || 3001;
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});