import { Database } from "./database.types";

// Exportar todos los tipos desde database.types.ts
export * from "./database.types";

// Tipos adicionales consolidados desde otros archivos
export type VoidFunction = () => void;

export type RelationType = "like" | "dislike" | "superlike" | "superlikeReceived" | "block";

export type SwipeType = "like" | "dislike" | "superlike";

export interface UserReaction {
  type: "like" | "smile" | "love";
  emoji?: "👍" | "😊" | "❤️";
  profileImage?: string;
  userId: string;
}

export interface ApiResponse<T = any> {
  data: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T = any> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Tipos basados en la estructura de la base de datos
export type User = Database["public"]["Tables"]["users"]["Row"];
export type UserInsert = Database["public"]["Tables"]["users"]["Insert"];
export type UserUpdate = Database["public"]["Tables"]["users"]["Update"];

export type Post = Database["public"]["Tables"]["posts"]["Row"];
export type PostInsert = Database["public"]["Tables"]["posts"]["Insert"];
export type PostUpdate = Database["public"]["Tables"]["posts"]["Update"];

export type Relation = Database["public"]["Tables"]["relations"]["Row"];
export type RelationInsert = Database["public"]["Tables"]["relations"]["Insert"];
export type RelationUpdate = Database["public"]["Tables"]["relations"]["Update"];

export type Match = Database["public"]["Tables"]["matches"]["Row"];
export type MatchInsert = Database["public"]["Tables"]["matches"]["Insert"];
export type MatchUpdate = Database["public"]["Tables"]["matches"]["Update"];

export type Message = Database["public"]["Tables"]["messages"]["Row"];
export type MessageInsert = Database["public"]["Tables"]["messages"]["Insert"];
export type MessageUpdate = Database["public"]["Tables"]["messages"]["Update"];

export type Report = Database["public"]["Tables"]["reports"]["Row"];
export type ReportInsert = Database["public"]["Tables"]["reports"]["Insert"];
export type ReportUpdate = Database["public"]["Tables"]["reports"]["Update"];

export type Ad = Database["public"]["Tables"]["ads"]["Row"];
export type AdInsert = Database["public"]["Tables"]["ads"]["Insert"];
export type AdUpdate = Database["public"]["Tables"]["ads"]["Update"];

export type Setting = Database["public"]["Tables"]["settings"]["Row"];
export type SettingInsert = Database["public"]["Tables"]["settings"]["Insert"];
export type SettingUpdate = Database["public"]["Tables"]["settings"]["Update"];

export type Stat = Database["public"]["Tables"]["stats"]["Row"];
export type StatInsert = Database["public"]["Tables"]["stats"]["Insert"];
export type StatUpdate = Database["public"]["Tables"]["stats"]["Update"];

export type Reward = Database["public"]["Tables"]["rewards"]["Row"];
export type RewardInsert = Database["public"]["Tables"]["rewards"]["Insert"];
export type RewardUpdate = Database["public"]["Tables"]["rewards"]["Update"];

export type DeletedUser = Database["public"]["Tables"]["deleted_users"]["Row"];
export type DeletedUserInsert = Database["public"]["Tables"]["deleted_users"]["Insert"];
export type DeletedUserUpdate = Database["public"]["Tables"]["deleted_users"]["Update"];

// Tipos extendidos para funcionalidad específica
export interface UserRecommendation extends Omit<User, "affinity" | "distance"> {
  distance?: number | null;
  affinity?: number | null;
  likeBack?: boolean;
  profile?: {
    firstName?: string;
    lastName?: string;
    bio?: string;
    faithDescription?: string;
    images?: string[];
    gender?: string;
    birthday?: string;
    children?: boolean;
    interests?: string[];
    church?: string;
    maritalStatus?: string;
    drinkingHabits?: string;
  };
}

export interface UserMatch extends Omit<User, "id"> {
  _id: string;
  name?: string;
  profileImage?: string;
  connectionType?: string;
  isOnline?: boolean;
}

export interface SocialPostModel {
  _id: string;
  userId: string;
  imageUrl: string;
  caption: string;
  category: string;
  createdAt: string;
  reactions: UserReaction[];
}

export interface SocialPost extends SocialPostModel {
  userData: {
    name: string;
    profileImage: string;
    plan: string;
    goldUntil?: string;
  };
}

// Tipo específico para mensajes de chat (compatible con el uso actual)
export interface ChatMessage {
  _id?: string;
  userId: string;
  createdAt: Date;
  text: string;
  conversationId: string;
}

export interface ChatItem {
  _id: string;
  lastMessage: ChatMessage;
  userData: {
    _id: string;
    name: string;
    profileImage: string;
    isOnline: boolean;
  };
}

export interface MatchWithDetails extends Match {
  lastMessage: {
    text: string;
    userId: string;
    createdAt: Date;
  };
}

export interface Recommendation {
  _id: string;
  distance: number;
  affinity: number;
  profile: {
    firstName?: string;
    lastName?: string;
    bio?: string;
    faithDescription?: string;
    images?: string[];
    gender?: string;
    birthday?: string;
    children?: boolean;
    interests?: string[];
    church?: string;
    maritalStatus?: string;
    drinkingHabits?: string;
  };
}

// Tipos para inputs de formularios
export interface SaveMatchInput {
  itemId: string;
  isInstant: boolean;
}

export interface SaveRelationInput {
  itemId: string;
  type: SwipeType;
}
