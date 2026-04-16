// Marca de alimentos 

export interface IFoodBrand {
    name: string;
    proteinQuality: number; // 1-10
    specialty?: string;
    description: string;
    createdAt: Date;
  }