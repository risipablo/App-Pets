

export interface IUser{
    name: string;
    email: string;
    password: string;
    role: 'admin' | 'user';
    phone?: string;
    country?: string;
    avatarUrl?: string | null;
    avatarPublicId?:string | null
    createdAt?: Date;
    updatedAt?: Date;
    comparePassword(candidatePassword:string): Promise<boolean>
}