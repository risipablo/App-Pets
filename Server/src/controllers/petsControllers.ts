// Controller for handleiding add pets

import { Request } from "express";
import petModel from "../models/pet.model";
import { Response } from "express";


export const getPet = async (req:Request,res:Response) => {
    try{
        const pet = await petModel.find()
        res.json(pet)
    }catch(err) {
        const error = err as Error;
        if (error.name === 'ValidationError') {
          return res.status(400).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal server error' });
      }
}

export const addPet = async(req:Request,res:Response) => {
    const {name,breed,type,age,sex,castrated,birthDate, weight} = req.body
    // const userId = req.user?._id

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
            weight: weight || null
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

export const deletePet = async (req:Request, res:Response) => {
    const {id} = req.params

    try{
        const pet = await petModel.findOneAndDelete({_id:id})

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

export const deleteAllPet = async (req:Request, res:Response) => {
    try{
        const result = await petModel.deleteMany({})
        res.json(result)
    } catch(err) {
        const error = err as Error;
        if (error.name === 'ValidationError') {
          return res.status(400).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal server error' });
      }
}

export const editPet = async (req:Request, res:Response) => {
    const {id} = req.params
    const {name,breed,type,age,sex,castrated,birthDate, weight} = req.body

    try{
        const savePet = await petModel.findOneAndUpdate(
            {_id:id},
            {name,breed,type,age,sex,castrated,birthDate, weight},
            {new:true}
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