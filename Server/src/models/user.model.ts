import mongoose, { Schema } from "mongoose";
import { IUser } from "../types/user.type";
import bcrypt from "bcrypt";

const UserSchema = new Schema<IUser>(
    {
        name: { type: String, required: true, unique: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        password: {
            type: String,
            required: true,
            minLength: [9, "La contraseña debe tener al menos 9 caracteres"],
            validate: {
                validator: function (value: string) {
                    return /[A-Z]/.test(value) && /[a-z]/.test(value) && /\d/.test(value);
                },
                message: "La contraseña debe tener mayúscula, minúscula y número",
            },
        },
        role: {
            type: String,
            enum: ["admin", "user"],
            default: "user",
        },
        phone: { type: String, trim: true },
        country: { type: String, trim: true },
        city: { type: String, trim: true },
        birthDate: { type: Date, default: null },
        gender: {
            type: String,
            enum: ["masculino", "femenino", "otro", "prefiero_no_decir"],
            default: null,
        },
        avatarUrl: { type: String, default: null },
        avatarPublicId: { type: String, default: null },
    },
    { timestamps: true }
);

UserSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return;
    }

    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
});

UserSchema.methods.comparePassword = async function (candidatePassword: string) {
    return await bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model<IUser>("User", UserSchema);