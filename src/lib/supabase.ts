import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { Database } from "../../types/database.types";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "⚠️ Supabase credentials not configured. Please set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY in your .env file"
  );
  console.warn("📝 Copy env.example to .env and configure your Supabase credentials");
}

// Crear cliente con valores por defecto si no están configurados
const defaultUrl = supabaseUrl || "https://placeholder.supabase.co";
const defaultKey = supabaseAnonKey || "placeholder-key";

export const supabase = createClient<Database>(defaultUrl, defaultKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
});

// Función para verificar si Supabase está configurado correctamente
export const isSupabaseConfigured = () => {
  return !!(
    supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl !== "https://placeholder.supabase.co" &&
    supabaseAnonKey !== "placeholder-key"
  );
};

// Función para obtener información de configuración
export const getSupabaseConfig = () => {
  return {
    isConfigured: isSupabaseConfigured(),
    url: supabaseUrl,
    hasUrl: !!supabaseUrl,
    hasKey: !!supabaseAnonKey,
  };
};

// Tipos de autenticación
export type AuthUser = Database["public"]["Tables"]["users"]["Row"];
export type AuthSession = Database["public"]["Tables"]["users"]["Insert"];

// Funciones auxiliares de autenticación
export const getCurrentUser = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error) throw error;
  return user;
};

export const getCurrentSession = async () => {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();
  if (error) throw error;
  return session;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

// Funciones para manejo de usuarios
export const getUserProfile = async (userId: string) => {
  const { data, error } = await supabase.from("users").select("*").eq("id", userId).single();

  if (error) throw error;
  return data;
};

export const updateUserProfile = async (userId: string, updates: Partial<AuthUser>) => {
  const { data, error } = await supabase
    .from("users")
    .update(updates)
    .eq("id", userId)
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Funciones para manejo de ubicación
export const updateUserLocation = async (userId: string, latitude: number, longitude: number) => {
  const { data, error } = await supabase
    .from("users")
    .update({
      location: `POINT(${longitude} ${latitude})`,
      last_activity_at: new Date().toISOString(),
    })
    .eq("id", userId)
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Funciones para manejo de swipes/matches
export const createSwipe = async (
  userId: string,
  targetUserId: string,
  swipeType: "like" | "dislike" | "super_like"
) => {
  const { data, error } = await supabase
    .from("relations")
    .insert({
      user_id: userId,
      target_user_id: targetUserId,
      swipe_type: swipeType,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const getMatches = async (userId: string) => {
  const { data, error } = await supabase
    .from("matches")
    .select(
      `
      *,
      user1:users!matches_user1_id_fkey(*),
      user2:users!matches_user2_id_fkey(*)
    `
    )
    .or(`user1_id.eq.${userId},user2_id.eq.${userId}`)
    .eq("deleted", false)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
};

// Funciones para manejo de mensajes
export const getMessages = async (
  conversationId: string,
  limit: number = 50,
  offset: number = 0
) => {
  const { data, error } = await supabase
    .from("messages")
    .select(
      `
      *,
      sender:users!messages_sender_id_fkey(*)
    `
    )
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) throw error;
  return data.reverse(); // Mostrar mensajes más antiguos primero
};

export const sendMessage = async (
  conversationId: string,
  senderId: string,
  text?: string,
  imageUrl?: string,
  audioUrl?: string
) => {
  const { data, error } = await supabase
    .from("messages")
    .insert({
      conversation_id: conversationId,
      sender_id: senderId,
      text,
      image_url: imageUrl,
      audio_url: audioUrl,
      sent: true,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Funciones para manejo de posts
export const getPosts = async (userId?: string, limit: number = 20, offset: number = 0) => {
  let query = supabase
    .from("posts")
    .select(
      `
      *,
      user:users!posts_user_id_fkey(*)
    `
    )
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (userId) {
    query = query.eq("user_id", userId);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data;
};

export const createPost = async (
  userId: string,
  imageUrl: string,
  caption?: string,
  category?: string
) => {
  const { data, error } = await supabase
    .from("posts")
    .insert({
      user_id: userId,
      image_url: imageUrl,
      caption,
      category,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Funciones para recomendaciones
export const getRecommendations = async (userId: string, limit: number = 10) => {
  // Esta función necesitará ser implementada con lógica de recomendación
  // Por ahora, retornamos usuarios que no han sido swiped por el usuario actual
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .neq("id", userId)
    .not("id", "in", `(SELECT target_user_id FROM relations WHERE user_id = '${userId}')`)
    .limit(limit);

  if (error) throw error;
  return data;
};

// Configuración de Realtime
export const setupRealtimeListeners = () => {
  // Listener para mensajes en tiempo real
  const messagesSubscription = supabase
    .channel("messages")
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "messages",
      },
      (payload) => {
        console.log("New message received:", payload);
        // Aquí puedes actualizar el estado de la app o mostrar notificaciones
      }
    )
    .subscribe();

  // Listener para matches en tiempo real
  const matchesSubscription = supabase
    .channel("matches")
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "matches",
      },
      (payload) => {
        console.log("New match received:", payload);
        // Aquí puedes mostrar notificaciones de nuevo match
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(messagesSubscription);
    supabase.removeChannel(matchesSubscription);
  };
};
