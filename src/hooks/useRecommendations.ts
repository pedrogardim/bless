import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { getCurrentUser } from "../lib/supabase";

export interface Recommendation {
  _id: string;
  profile: {
    _id: string;
    firstName: string;
    lastName?: string;
    birthday?: string;
    faithDescription?: string;
    church?: string;
    interests: string[];
    images: string[];
    bio?: string;
    gender?: string;
    children?: boolean;
    maritalStatus?: string;
    drinkingHabits?: string;
  };
  distance: number;
  affinity: number;
}

// Función para obtener recomendaciones
const fetchRecommendations = async (): Promise<Recommendation[]> => {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Usuario no autenticado");
  }

  // Obtener usuarios que el usuario actual no ha swiped
  const { data: swipedUsers, error: swipedError } = await supabase
    .from("relations")
    .select("target_user_id")
    .eq("user_id", user.id);

  if (swipedError) throw swipedError;

  const swipedUserIds = swipedUsers?.map((r: any) => r.target_user_id) || [];

  // Obtener recomendaciones basadas en filtros del usuario
  const { data: userProfile, error: profileError } = await supabase
    .from("users")
    .select("*")
    .eq("id", user.id)
    .single();

  if (profileError) throw profileError;

  // Construir query de recomendaciones
  let query = supabase
    .from("users")
    .select("*")
    .neq("id", user.id)
    .not("id", "in", `(${swipedUserIds.map((id) => `'${id}'`).join(",")})`)
    .eq("invisible_mode", false);

  const profile = userProfile as any;

  // Aplicar filtros de género
  if (profile.filter_show_gender) {
    query = query.eq("gender", profile.filter_show_gender);
  }

  // Aplicar filtros de edad
  if (profile.filter_age_range) {
    const ageRange = profile.filter_age_range as [number, number];
    const currentYear = new Date().getFullYear();
    const minBirthYear = currentYear - ageRange[1];
    const maxBirthYear = currentYear - ageRange[0];

    query = query.gte("birthday", `${minBirthYear}-01-01`).lte("birthday", `${maxBirthYear}-12-31`);
  }

  // Aplicar filtro de distancia si el usuario tiene ubicación
  if (profile.location && profile.filter_distance) {
    // Usar PostGIS para calcular distancia
    query = (query as any)
      .select(
        `*,
        ST_Distance(
          location::geography, 
          ST_GeogFromText('POINT(${profile.location}')::geography
        ) as distance_meters`
      )
      .lte("distance_meters", profile.filter_distance * 1000);
  }

  // Aplicar filtros adicionales
  if (profile.filter_children) {
    if (profile.filter_children === "yes") {
      query = query.eq("children", true);
    } else if (profile.filter_children === "no") {
      query = query.eq("children", false);
    }
  }

  if (profile.filter_relationship) {
    query = query.eq("marital_status", profile.filter_relationship);
  }

  // Ordenar por distancia o afinidad
  if (profile.filter_sort_mode === "distance" && profile.location) {
    query = query.order("distance_meters", { ascending: true });
  } else {
    query = query.order("affinity", { ascending: false });
  }

  // Limitar resultados
  query = query.limit(20);

  const { data, error: recommendationsError } = await query;

  if (recommendationsError) throw recommendationsError;

  // Transformar datos al formato esperado por la app
  const transformedRecommendations: Recommendation[] =
    data?.map((user: any) => ({
      _id: user.id,
      profile: {
        _id: user.id,
        firstName: user.first_name || "",
        lastName: user.last_name || "",
        birthday: user.birthday || "",
        faithDescription: user.faith_description || "",
        church: user.church || "",
        interests: (user.interests as string[]) || [],
        images: (user.images as string[]) || [],
        bio: user.bio || "",
        gender: user.gender || "",
        children: user.children || false,
        maritalStatus: user.marital_status || "",
        drinkingHabits: user.drinking_habits || "",
      },
      distance: user.distance_meters ? user.distance_meters / 1000 : 0,
      affinity: user.affinity || 0,
    })) || [];

  return transformedRecommendations;
};

export const useRecommendations = () => {
  const queryClient = useQueryClient();

  const {
    data: recommendations = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["recommendations"],
    queryFn: fetchRecommendations,
    staleTime: 5 * 60 * 1000, // 5 minutos
    gcTime: 10 * 60 * 1000, // 10 minutos
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });

  const removeRecommendation = (userId: string) => {
    queryClient.setQueryData(["recommendations"], (oldData: Recommendation[] | undefined) => {
      if (!oldData) return [];
      return oldData.filter((rec) => rec._id !== userId);
    });
  };

  return {
    recommendations,
    isLoading,
    error: error?.message || null,
    refetch,
    removeRecommendation,
  };
};
