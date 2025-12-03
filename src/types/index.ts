export type User = {
    uid: string;
    email: string | null;
    displayName: string | null;
    familyId: string | null;
};

export type Family = {
    id: string;
    name: string;
    memberIds: string[];
    currentChefId: string | null;
    restrictions?: string[];
};

export type TagCategory = 'base' | 'side' | 'logistics' | 'restrictions' | 'style';

export type DishTags = {
    base: string[];
    side: string[];
    logistics: string[];
    restrictions: string[];
    style: string[];
};

export type Dish = {
    id: string;
    name: string;
    tags: DishTags;
    lastServedDate?: string; // ISO date string
    imageUrl?: string;
};

export type Vote = 'yes' | 'no';

export type SessionStatus = 'suggesting' | 'voting' | 'decided';

export type Session = {
    id: string;
    familyId: string;
    status: SessionStatus;
    candidateDishId: string | null;
    votes: Record<string, Vote>; // userId -> vote
    createdAt: string; // ISO date string
};
