export interface IPet {
    _id: string;
    name: string;
    type: string;
    breed: string;
    age: number;
    sex: string;
    castrated: string;
    birthDate?: string;
    weight?: number;
    avatarUrl?: string | null;
    avatarPublicId?: string | null;
    createdAt?: string;
    updatedAt?: string;
}

export interface PetFormData {
    name: string;
    type: string;
    breed: string;
    age: number;
    sex: string;
    castrated: string;
    birthDate?: string;
    weight?: number;
}

export interface PetFormProps {
    formData: PetFormData;
    onChange: (field: string, value: string | number) => void;
    onSubmit: () => void;
    editingPet?: IPet | null;
    onCancelEdit?: () => void;
}

export interface PetRowProps {
    pets: IPet[];
    loading?: boolean;
    onEdit: (pet: IPet) => void;
    onDelete: (id: string) => void;
    onUploadImage: (petId: string, file: File) => void;
    onDeleteImage: (petId: string) => void;
}