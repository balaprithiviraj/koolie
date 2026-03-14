
export type UserRole = 'WORKER' | 'PROVIDER' | 'ADMIN';
export type Language = 'EN' | 'TA';

export enum Skill {
  MASON = 'Mason',
  HELPER = 'Helper',
  PAINTER = 'Painter',
  WELDER = 'Welder',
  ELECTRICIAN = 'Electrician',
  PLUMBER = 'Plumber',
  TILES = 'Tiles Worker',
  CARPENTER = 'Carpenter'
}

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  phone: string;
  skill?: Skill;
  experience?: number;
  dailyWage?: number;
  location: string;
  available: boolean;
  avatar?: string;
}

export interface JobPost {
  id: string;
  title: string;
  providerId: string;
  providerName: string;
  skillRequired: Skill;
  workerCount: number;
  duration: string;
  wage: number;
  location: string;
  description: string;
  timestamp: string;
}

export interface ConstructionMaterial {
  id: string;
  name: string;
  nameTa: string;
  category: 'MATERIALS' | 'TOOLS' | 'RENTAL' | 'TRANSPORT' | 'MACHINERY';
  distance: number;
  priceRange?: string;
  rentPrice?: string;
  shopName: string;
  phone: string;
  specifications?: string;
  isAvailable: boolean;
}

export interface CommunityPost {
  id: string;
  workerId: string;
  workerName: string;
  workerAvatar: string;
  skill: Skill;
  imageUrl: string;
  caption: string;
  captionTa: string;
  likes: number;
  timestamp: string;
  location: string;
}
