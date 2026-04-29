import {Router} from 'express'
import { addPet, deleteAllPet, deletePet, editPet, getPet } from '../controllers/pets.controller';
import { protect } from '../middlewares/authMiddleware';
const router = Router()

router.get('/pet', protect,getPet)
router.post('/pet',protect,addPet)
router.put('/pet/:id', protect,editPet)
router.delete('/pet/:id', protect,deletePet)
router.delete('/pet', protect,deleteAllPet)

export default router