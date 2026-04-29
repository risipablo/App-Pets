import  jwt from 'jsonwebtoken';
import { Request } from "express";
import { Response } from "express";
import { NextFunction } from "express";
import { IUser } from "../types/user.type";
import userModel from '../models/user.model';

interface IUserRequest extends Request{
    user?:IUser
}


export const protect = async(req:IUserRequest,res:Response,next:NextFunction)=>{

    let token

    if(req.cookies?.token){
        token = req.cookies.token
    }

    else if(req.headers['authorization']?.startsWith('Bearer')){
        token= req.headers.authorization.split(' ')[1]
    }

    if(!token){
        return res.status(401).json({error: 'Not authorized. Invalid token'})
    }

    const jwtSecret = process.env.JWT_SECRET
    if (!jwtSecret) {
        return res.status(500).json({ error: 'Server configuration error' })
    }

    try{
        const decoded = jwt.verify(token, jwtSecret) as jwt.JwtPayload
        if (!decoded || typeof decoded === 'string' || !decoded.id) {
            return res.status(401).json({error: 'Invalid token payload'});
        }

        const user = await userModel.findById(decoded.id).select('-password')

        if(!user){
            return res.status(401).json({error: "User not found"})
        }

        req.user= user
        next()
    
    }catch(err) {
        const error = err as Error;
        if (error.name === 'TokenExpiredError') {
          return res.status(401).json({error: 'Token expired, please login again'});
        }
        return res.status(401).json({error: 'Invalid token'});
    }

}