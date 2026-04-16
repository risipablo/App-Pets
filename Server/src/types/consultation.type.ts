import { Types } from "mongoose";

export interface IConsultation{
    userId:Types.ObjectId;
    subject: string;
    message: string;
    status: 'pendiente' | 'responder' | 'resuelto';
    response?: string;
    createdAt: Date;
  }