// Controller for handleiding add pets

import { Request } from "express";
import petModel from "../models/pet.model";
import { Response } from "express";
import { Types } from "mongoose";
import { IUser } from "../types/user.type";

interface IUserRequest extends Request {
  user?: IUser & { _id: Types.ObjectId };
}

export const getPet = async (req: IUserRequest, res: Response) => {
  const userId = req.user?._id;
  if (!userId) {
    return res.status(401).json({ error: "Not authorized" });
  }

    try{
        const pet = await petModel.find({ userId });
        res.json(pet)
    }catch(err) {
        const error = err as Error;
        if (error.name === 'ValidationError') {
          return res.status(400).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal server error' });
      }
}

export const addPet = async (req: IUserRequest, res: Response) => {
    const {name,breed,type,age,sex,castrated,birthDate, weight} = req.body
    const userId = req.user?._id

    if (!name || !breed || !type || !age || !sex) {
        return res.status(400).json({ 
          message: 'Missing required fields: name, breed, type, age, sex' 
        });
      }
    
    try{
        
        const newPet = new petModel({
            name,
            breed,
            type,
            age,
            sex,
            castrated: castrated || false,
            birthDate: birthDate || null,
            weight: weight || null,
            userId: req.user?._id
        })

        const result = await newPet.save()
        res.json(result)
    }catch(err) {
        const error = err as Error;
        if (error.name === 'ValidationError') {
          return res.status(400).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal server error' });
      }
}

export const deletePet = async (req:IUserRequest, res:Response) => {
    const {id} = req.params
    const userId = req.user?._id

    if (!id) {
      return res.status(400).json({ error: "ID is required" });
    }

    try{
        const pet = await petModel.findOneAndDelete({_id:id,userId})

        if(!pet){
            return res.status(401).json({error: "User not authorized"})
        }

        res.json(pet)
    } catch(err) {
        const error = err as Error;
        if (error.name === 'ValidationError') {
          return res.status(400).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal server error' });
      }
}

export const deleteAllPet = async (req:IUserRequest, res:Response) => {
  const {id} = req.params
  const userId = req.user?._id
  

    try{
        const result = await petModel.deleteMany({_id:id,userId})
        res.json(result)
    } catch(err) {
        const error = err as Error;
        if (error.name === 'ValidationError') {
          return res.status(400).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal server error' });
      }
}

export const editPet = async (req:IUserRequest, res:Response) => {
    const {id} = req.params
    const userId = req.user?._id
    const {name,breed,type,age,sex,castrated,birthDate, weight} = req.body

    if (!id) {
      return res.status(400).json({ error: "ID es requerido" });
  }

    try{
        const savePet = await petModel.findOneAndUpdate(
            {_id:id, userId},
            {name,breed,type,age,sex,castrated,birthDate, weight},
            {new:true, runValidators:true}
        )

        if (!savePet) {
            return res.status(404).json({ error: "Pet not found" });
        }

        if (sex && !['masculino', 'femenino'].includes(sex)) {
            return res.status(400).json({ error: 'Sex must be "masculino" or "femenino"' });
        }

        res.json(savePet)
    } catch(err) {
        const error = err as Error;
        if (error.name === 'ValidationError') {
          return res.status(400).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal server error' });
    }
}