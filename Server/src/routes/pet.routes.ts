import { Router } from "express";
import {
  addPet,
  deleteAllPet,
  deletePet,
  editPet,
  getPet,
} from "../controllers/pets.controller";
import {
  uploadPetImage,
  deletePetImage,
  getPetImage,
} from "../controllers/petImage.controller";
import { protect } from "../middlewares/authMiddleware";
import upload from "../middlewares/upload";

const router = Router();

router.get("/pet", protect, getPet);
router.post("/pet", protect, addPet);
router.put("/pet/:id", protect, editPet);
router.delete("/pet/:id", protect, deletePet);
router.delete("/pet", protect, deleteAllPet);

router.post("/pet/:petId/image", protect, upload.single("image"), uploadPetImage);
router.delete("/pet/:petId/image", protect, deletePetImage);
router.get("/pet/:petId/image", protect, getPetImage);

export default router;