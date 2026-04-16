import {Router} from 'express'
import { addPet, deleteAllPet, deletePet, editPet, getPet } from '../controllers/petsControllers';
const router = Router()

router.get('/pet', getPet)
router.post('/pet',addPet)
router.put('/pet/:id', editPet)
router.delete('/pet/:id', deletePet)
router.delete('/pet', deleteAllPet)

export default router