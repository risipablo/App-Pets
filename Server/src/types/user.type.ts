export interface IUser {
    name: string;
    email: string;
    password: string;
    role: 'admin' | 'user';
    phone?: string;
    country?: string;
    city?: string;
    birthDate?: Date | null;
    gender?: 'masculino' | 'femenino' | 'otro' | 'prefiero_no_decir' | null;
    avatarUrl?: string | null;
    avatarPublicId?: string | null;
    createdAt?: Date;
    updatedAt?: Date;
    comparePassword(candidatePassword: string): Promise<boolean>;
}