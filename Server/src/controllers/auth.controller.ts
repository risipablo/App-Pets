import UserModel from "../models/user.model"
import { Request } from "express";
import { Response } from "express";
import jwt from "jsonwebtoken"
import crypto from "crypto"
import rateLimit from "express-rate-limit"
require('dotenv').config()

export const registerUser = async (req:Request, res:Response) => {
    const {email, password, name} = req.body

    if(!email || !password || !name){
        return res.status(400).json({error:"Complete todos los campos"})
    }

    try{
        const userExists = await UserModel.findOne({email})
        const nameExists = await UserModel.findOne({name})

        if(userExists){
            return res.status(400).json({error: "Este email ya esta vigente. Por favor, pruebe con otro"})
        } else if (nameExists){
            return res.status(400).json({error: "Este nombre ya esta vigente. Por favor, pruebe con otro"})
        }

        const newUser = new UserModel({email, password, name})
        await newUser.save()

        res.status(201).json({message: 'Registro de usuario exitoso'})
    }catch (err){
        console.log("Error en registro:", err)
        const details = err instanceof Error ? err.message : "Error desconocido"
        res.status(500).json({error: 'Error', details})
    }
}

export const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: {error: "Muchos intentos fallido, por favor pruebe más tarde"}
})


export const loginUser = async (req:Request,res:Response) => {
    const {email,password} = req.body
    
    if(!email || !password){
        return res.status(400).json({error: "Completar todos los campos"})
    }

    try{
        const user = await UserModel.findOne({email})

        if(!user){
            return res.status(401).json({error: 'Este email no es válido'})
        }

        if(!(await user.comparePassword(password))){
            return res.status(401).json({error: "Contraseña incorrecta"})
        }

        const jwtSecret = process.env.JWT_SECRET
        if (!jwtSecret) {
            return res.status(500).json({ error: "Server configuration error" })
        }

        const token = jwt.sign({id: user._id, role: user.role}, jwtSecret,{ expiresIn: '1h' })

        res.json({
            message: 'Bienvenido usuario', 
            token: token,  
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })
    } catch (err){
        console.log("Error en registro:", err)
        const details = err instanceof Error ? err.message : "Error desconocido"
        res.status(500).json({error: 'Error', details})
    }
}


export const logoutUser = (req: Request, res: Response) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
    });
    return res.status(200).json({ message: "Sesión cerrada correctamente" });
};