export interface User {
  _id: string;
  email?: string;
  profile?: {
    firstName?: string;
    lastName?: string;
    birthday?: Date;
    gender?: string;
    bio?: string;
    images?: string[];
    smoke?: boolean;
    children?: boolean;
    interests?: string[];
  };
  preferences?: {
    invisibleMode: boolean;
    blockSuggestion: boolean;
    blockInstant: boolean;
    pushOnMessage: boolean;
    pushOnLike: boolean;
    pushOnConnect: boolean;
  };
  filter?: {
    showMen: boolean;
    showMe: boolean;
    showWomen: boolean;
    distance: number;
    ageRange: number[];
    relationship: string;
  };
  location?: {
    type: 'Point';
    coordinates: number[];
  };
  plan?: string;
  planExpirationDate?: Date;
  expoPushTokens?: string[];
  fbId?: string;
  socialAuthType?: string;
  affiliateId?: string;
  platform?: string;
  createdAt?: Date;
  lastLoginAt?: Date;
  lastActivityAt?: Date;
  energyLevel?: number;
  affiliates?: string[];
}

export interface UserRecommendation extends User {
  distance_in_meters?: number;
  affinity?: number;
  likeBack?: boolean;
}

export interface UserMatch extends User {
  _id: string;
  name?: string;
  profileImage?: string;
  connectionType?: string;
  isOnline?: boolean;
}
