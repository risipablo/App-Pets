import mongoose, {Schema} from "mongoose";
import { IUser } from "../types/user.type";
import bcrypt from "bcrypt"


const UserSchema = new Schema<IUser>({
    name: { type: String, required: true, unique:true },
    email: { type: String, required: true, unique: true, lowercase:true, trim:true },
    password: { 
        type: String, 
        required: true,
        minLength:[9, 'La contraseña debe tener al menos 9 caracteres'],
        validate:{
            validator: function (value: string) {
                return /[A-Z]/.test(value);
            },
        },
     },
    role: { 
        type: String,
         enum: ['admin', 'user'], 
         default: 'user' 
        },
    phone: { type: String },
    country: { type: String },
    avatarUrl: {
        type: String,
        default: null
    },
    avatarPublicId: {
        type: String,
        default: null
    },
  }, { timestamps: true });



UserSchema.pre('save', async function(next:any){
    if(!this.isModified('password')) return next()

    try{
        const salt = await bcrypt.genSalt(12)
        this.password = await bcrypt.hash(this.password, salt)
    } catch(error){
        next(error as Error)
    }
})

UserSchema.methods.comparePassword = async function(candiatePassword: string){
    return await bcrypt.compare(candiatePassword, this.password)
} 

export default mongoose.model<IUser>('User', UserSchema);