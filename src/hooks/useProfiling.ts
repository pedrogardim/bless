import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";
import { getCurrentUser } from "../lib/supabase";

export interface ProfilingUser {
  id: string;
  profile: {
    firstName?: string;
    lastName?: string;
    gender?: string;
    birthday?: string;
    faithDescription?: string;
    interests?: string[];
    images?: string[];
    location?: {
      latitude: number;
      longitude: number;
      address?: string;
    };
  };
  filter: {
    relationship?: string;
    ageRange?: {
      min: number;
      max: number;
    };
    distance?: number;
  };
  expoPushTokens?: string[];
  created_at?: string;
  updated_at?: string;
}

export const useProfiling = () => {
  const queryClient = useQueryClient();

  // Obtener datos de profiling del usuario actual
  const {
    data: profilingUser,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["profiling"],
    queryFn: async (): Promise<ProfilingUser | null> => {
      const user = await getCurrentUser();
      if (!user) return null;

      const { data, error } = await supabase
        .from("user_profiles")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (error) {
        if (error.code === "PGRST116") {
          // No existe perfil, crear uno básico
          return {
            id: user.id,
            profile: {},
            filter: {},
          };
        }
        throw error;
      }

      return data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutos
  });

  // Mutación para actualizar una clave específica del perfil
  const updateProfilingKey = useMutation({
    mutationFn: async ({ key, value }: { key: string; value: any }) => {
      const user = await getCurrentUser();
      if (!user) throw new Error("Usuario no autenticado");

      // Determinar si es profile, filter, o location
      let updateData: any = {};

      if (key === "location" || key === "expoPushTokens") {
        updateData[key] = value;
      } else if (key === "relationship") {
        updateData.filter = { [key]: value };
      } else {
        updateData.profile = { [key]: value };
      }

      const { data, error } = await supabase
        .from("user_profiles")
        .upsert({
          user_id: user.id,
          ...updateData,
          updated_at: new Date().toISOString(),
        } as any)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      // Invalidar y refetch de los datos de profiling
      queryClient.invalidateQueries({ queryKey: ["profiling"] });
    },
  });

  // Mutación para actualizar todo el perfil
  const updateProfilingUser = useMutation({
    mutationFn: async (userData: Partial<ProfilingUser>) => {
      const user = await getCurrentUser();
      if (!user) throw new Error("Usuario no autenticado");

      const { data, error } = await supabase
        .from("user_profiles")
        .upsert({
          user_id: user.id,
          ...userData,
          updated_at: new Date().toISOString(),
        } as any)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profiling"] });
    },
  });

  // Función helper para actualizar una clave específica
  const setProfilingUserKey = (key: string, value: any) => {
    return updateProfilingKey.mutate({ key, value });
  };

  // Función helper para actualizar todo el usuario
  const setProfilingUser = (userData: Partial<ProfilingUser>) => {
    return updateProfilingUser.mutate(userData);
  };

  return {
    profilingUser,
    isLoading,
    error,
    refetch,
    setProfilingUserKey,
    setProfilingUser,
    updateProfilingKey,
    updateProfilingUser,
    isUpdating: updateProfilingKey.isPending || updateProfilingUser.isPending,
  };
};
