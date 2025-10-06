import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";
import { Database } from "../../types/database.types";

export type UserProfile = Database["public"]["Tables"]["users"]["Row"] & {
  images: string[];
  interests: string[];
  expo_push_tokens: string[];
  recommendations: any;
};

interface GetUserProfileParams {
  userId: string;
  targetUserId?: string;
}

// Hook para obtener perfil de usuario
export const useUserProfile = ({ userId, targetUserId }: GetUserProfileParams) => {
  return useQuery({
    queryKey: ["userProfile", userId, targetUserId],
    queryFn: async (): Promise<UserProfile> => {
      try {
        console.log("🔄 Fetching user profile for:", userId);

        const { data, error } = await supabase.from("users").select("*").eq("id", userId).single();

        if (error) {
          console.error("❌ Supabase error:", error);
          throw new Error(`Error fetching user profile: ${error.message}`);
        }

        if (!data) {
          throw new Error("User profile not found");
        }

        console.log("✅ User profile fetched:", data.id);
        return data as UserProfile;
      } catch (error) {
        console.error("❌ useUserProfile error:", error);
        throw error;
      }
    },
    enabled: !!userId,
    staleTime: 5 * 60 * 1000, // 5 minutos
    gcTime: 10 * 60 * 1000, // 10 minutos (cambié cacheTime por gcTime)
    retry: 2,
    retryDelay: 1000,
  });
};

// Hook para obtener múltiples perfiles de usuarios
export const useUserProfiles = (userIds: string[]) => {
  return useQuery({
    queryKey: ["userProfiles", userIds],
    queryFn: async (): Promise<UserProfile[]> => {
      if (userIds.length === 0) return [];

      const { data, error } = await supabase.from("users").select("*").in("id", userIds);

      if (error) {
        throw new Error(`Error fetching user profiles: ${error.message}`);
      }

      return data || [];
    },
    enabled: userIds.length > 0,
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
  });
};

// Hook para actualizar perfil de usuario
export const useUpdateUserProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, updates }: { userId: string; updates: Partial<UserProfile> }) => {
      const { data, error } = await supabase
        .from("users")
        .update({
          ...updates,
          last_activity_at: new Date().toISOString(),
        })
        .eq("id", userId)
        .select()
        .single();

      if (error) {
        throw new Error(`Error updating user profile: ${error.message}`);
      }

      return data;
    },
    onSuccess: (data, variables) => {
      // Invalidar y actualizar cache
      queryClient.invalidateQueries({ queryKey: ["userProfile", variables.userId] });
      queryClient.invalidateQueries({ queryKey: ["userProfiles"] });

      // Actualizar cache específico
      queryClient.setQueryData(["userProfile", variables.userId], data);
    },
  });
};

// Hook para buscar usuarios
export const useSearchUsers = (searchTerm: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ["searchUsers", searchTerm],
    queryFn: async (): Promise<UserProfile[]> => {
      if (!searchTerm.trim()) return [];

      const { data, error } = await supabase
        .from("users")
        .select("*")
        .or(
          `first_name.ilike.%${searchTerm}%,last_name.ilike.%${searchTerm}%,email.ilike.%${searchTerm}%`
        )
        .limit(20);

      if (error) {
        throw new Error(`Error searching users: ${error.message}`);
      }

      return data || [];
    },
    enabled: enabled && searchTerm.trim().length > 0,
    staleTime: 2 * 60 * 1000, // 2 minutos para búsquedas
    cacheTime: 5 * 60 * 1000,
  });
};

// Hook para obtener usuarios online
export const useOnlineUsers = () => {
  return useQuery({
    queryKey: ["onlineUsers"],
    queryFn: async (): Promise<UserProfile[]> => {
      const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();

      const { data, error } = await supabase
        .from("users")
        .select("*")
        .gte("last_activity_at", oneHourAgo)
        .order("last_activity_at", { ascending: false })
        .limit(50);

      if (error) {
        throw new Error(`Error fetching online users: ${error.message}`);
      }

      return data || [];
    },
    staleTime: 30 * 1000, // 30 segundos
    cacheTime: 2 * 60 * 1000,
    refetchInterval: 60 * 1000, // Refrescar cada minuto
  });
};

// Hook para verificar si un usuario está online
export const useIsUserOnline = (userId: string) => {
  return useQuery({
    queryKey: ["isUserOnline", userId],
    queryFn: async (): Promise<boolean> => {
      const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();

      const { data, error } = await supabase
        .from("users")
        .select("last_activity_at")
        .eq("id", userId)
        .single();

      if (error) {
        return false;
      }

      return new Date(data.last_activity_at) > new Date(oneHourAgo);
    },
    enabled: !!userId,
    staleTime: 30 * 1000,
    cacheTime: 2 * 60 * 1000,
    refetchInterval: 60 * 1000,
  });
};
