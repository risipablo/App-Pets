export interface ITip extends Document {
    category: 'food' | 'health' | 'medication' | 'behavior' | 'general';
    title: string;
    content: string;
    createdAt: Date;
  }