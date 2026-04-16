import mongoose from "mongoose"


const connectDB = async ():Promise<void> => {
    try{
        const mongoURI = process.env.MONGODB || ''
        await mongoose.connect(mongoURI)
        console.log("✅ Conexión exitosa con la base de datos")
    } catch(err){
        console.error('Conexion fallida')
        process.exit(1)
    }
}

export default connectDB