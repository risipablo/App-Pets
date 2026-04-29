
import { Request } from "express";
import { Response } from "express";
import {Router} from'express'
import { protect } from '../middlewares/authMiddleware';
import { IUser } from '../types/user.type';

const router = Router()

interface IUserRequest extends Request{
    user?:IUser
}


router.get('/validate-token', protect, (req: IUserRequest ,res: Response) => {
    const user = req.user // verifica si el usuario existe
    res.status(200).json({
        succes:true,
        user: {
            // ?? => manejo de valores nulos o indefinidos
            
            id:(user as IUser & {_id?:string})?._id ?? null,
            name: user?.name ?? null,
            email: user?.email ?? null,
            role: user?.role ?? null
        },
        tokenValidate:true,
        expiresIn:'1h'
    })
})

export default router