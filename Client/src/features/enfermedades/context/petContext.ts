import { createContext, createElement, useContext, useEffect, useState, type ReactNode } from "react";
import type { IPet } from "../../pets/types/pet.type";
import { usePet } from "../../pets/hook/usePet";



const SELECTED_PET_KEY = 'selectedPetId';

interface PetContextValue {
    pets: IPet[];
    selectedPet: IPet | null;
    setSelectedPet: (pet: IPet) => void;
    loading: boolean;
    refresh: () => Promise<void>;
}

const PetContext = createContext<PetContextValue | undefined>(undefined);

export const PetProvider = ({ children }: { children: ReactNode }) => {
    const { pet: pets, loading, refetch } = usePet();
    const [selectedPet, setSelectedPetState] = useState<IPet | null>(null);

    useEffect(() => {
        if (!pets.length) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setSelectedPetState(null);
            return;
        }
        const storedId = localStorage.getItem(SELECTED_PET_KEY);
        const found = pets.find((p) => p._id === storedId);
        if (found) setSelectedPetState(found);
        else {
            setSelectedPetState(pets[0]);
            localStorage.setItem(SELECTED_PET_KEY, pets[0]._id);
        }
    }, [pets]);

    const setSelectedPet = (pet: IPet) => {
        setSelectedPetState(pet);
        localStorage.setItem(SELECTED_PET_KEY, pet._id);
    };

    return createElement(
        PetContext.Provider,
        { value: { pets, selectedPet, setSelectedPet, loading, refresh: refetch } },
        children,
    );
};

export const usePetContext = () => {
    const ctx = useContext(PetContext);
    if (!ctx) throw new Error('usePetContext debe usarse dentro de PetProvider');
    return ctx;
};