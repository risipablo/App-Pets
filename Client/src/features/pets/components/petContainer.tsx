import { useState } from "react";
import { usePet } from "../hook/usePet";
import { FormPets } from "./formPets";
import { PetRow } from "./petRow";
import type { IPet, PetFormData } from "../types/pet.type";

const EMPTY_FORM: PetFormData = {
    name: '',
    type: '',
    breed: '',
    age: 0,
    sex: '',
    castrated: '',
    birthDate: '',
    weight: 0
};

export const PetContainer = () => {

    const {
        pet, loading, addPet, editPet, deletePet, uploadPetImage, deletePetImage
    } = usePet();

    const [formData, setFormData] = useState<PetFormData>(EMPTY_FORM);
    const [editingPet, setEditingPet] = useState<IPet | null>(null);
    const [addModal, setAddModal] = useState(false);

    const handleChange = (field: string, value: string | number) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async () => {
        if (editingPet) {
            await editPet(editingPet._id, formData);
        } else {
            await addPet(formData);
        }
        setFormData(EMPTY_FORM);
        setEditingPet(null);
    };

    const handleEdit = (pet: IPet) => {
        setEditingPet(pet);
        setFormData({
            name: pet.name,
            type: pet.type,
            breed: pet.breed,
            age: pet.age,
            sex: pet.sex,
            castrated: pet.castrated,
            birthDate: pet.birthDate || '',
            weight: pet.weight || 0
        });
        setAddModal(true);
    };

    const handleCancelEdit = () => {
        setEditingPet(null);
        setFormData(EMPTY_FORM);
    };

    return (
        <>
            <div>
                <FormPets
                    formData={formData}
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                    editingPet={editingPet}
                    onCancelEdit={handleCancelEdit}
                    isOpen={addModal}
                    onOpen={() => setAddModal(true)}
                    onClose={() => setAddModal(false)}
                />
            </div>

            <PetRow
                pets={pet}
                loading={loading}
                onEdit={handleEdit}
                onDelete={deletePet}
                onUploadImage={uploadPetImage}
                onDeleteImage={deletePetImage}
            />
        </>
    );
};