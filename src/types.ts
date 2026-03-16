export interface Shelter {
  id: string;
  name: string;
  email: string;
  address?: string;
  phone?: string;
  created_at?: string;
}

export interface Pet {
  id: string;
  name: string;
  species: 'dog' | 'cat' | 'rabbit';
  breed?: string;
  age?: number;
  description?: string;
  photos: string[];
  shelter_id: string;
  status: 'available' | 'adopted';
  created_at: string;
}
