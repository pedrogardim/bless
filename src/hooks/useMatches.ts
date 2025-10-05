import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";
import { getCurrentUser } from "../lib/supabase";

export interface Match {
  _id: string;
  user1: {
    _id: string;
    firstName: string;
    lastName?: string;
    images: string[];
    bio?: string;
    birthday?: string;
    faithDescription?: string;
    church?: string;
    interests: string[];
  };
  user2: {
    _id: string;
    firstName: string;
    lastName?: string;
    images: string[];
    bio?: string;
    birthday?: string;
    faithDescription?: string;
    church?: string;
    interests: string[];
  };
  createdAt: string;
  isInstant: boolean;
}

// Función para obtener matches
const fetchMatches = async (): Promise<Match[]> => {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Usuario no autenticado");
  }

  const { data, error: matchesError } = await supabase
    .from("matches")
    .select(
      `
      *,
      user1:users!matches_user1_id_fkey(*),
      user2:users!matches_user2_id_fkey(*)
    `
    )
    .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)
    .eq("deleted", false)
    .order("created_at", { ascending: false });

  if (matchesError) throw matchesError;

  const transformedMatches: Match[] = (data || []).map((match: any) => ({
    _id: match.id,
    user1: {
      _id: match.user1.id,
      firstName: match.user1.first_name || "",
      lastName: match.user1.last_name || "",
      images: (match.user1.images as string[]) || [],
      bio: match.user1.bio || "",
      birthday: match.user1.birthday || "",
      faithDescription: match.user1.faith_description || "",
      church: match.user1.church || "",
      interests: (match.user1.interests as string[]) || [],
    },
    user2: {
      _id: match.user2.id,
      firstName: match.user2.first_name || "",
      lastName: match.user2.last_name || "",
      images: (match.user2.images as string[]) || [],
      bio: match.user2.bio || "",
      birthday: match.user2.birthday || "",
      faithDescription: match.user2.faith_description || "",
      church: match.user2.church || "",
      interests: (match.user2.interests as string[]) || [],
    },
    createdAt: match.created_at,
    isInstant: match.is_instant || false,
  }));

  return transformedMatches;
};

// Función para remover match
const removeMatchMutation = async (matchId: string): Promise<void> => {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Usuario no autenticado");
  }

  const { error } = await (supabase.from("matches") as any)
    .update({ deleted: true })
    .eq("id", matchId);

  if (error) throw error;
};

export const useMatches = () => {
  const queryClient = useQueryClient();

  const {
    data: matches = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["matches"],
    queryFn: fetchMatches,
    staleTime: 2 * 60 * 1000, // 2 minutos
    gcTime: 5 * 60 * 1000, // 5 minutos
    retry: 3,
  });

  const removeMatchMutation_ = useMutation({
    mutationFn: removeMatchMutation,
    onSuccess: (_, matchId) => {
      // Actualizar cache local
      queryClient.setQueryData(["matches"], (oldData: Match[] | undefined) => {
        if (!oldData) return [];
        return oldData.filter((match) => match._id !== matchId);
      });
    },
  });

  const getOtherUser = (match: Match) => {
    // Esta función necesita ser async para obtener el usuario actual
    // Por ahora retornamos null y se manejará en el componente
    return null;
  };

  const getMatchByUserId = (userId: string) => {
    return matches.find((match) => match.user1._id === userId || match.user2._id === userId);
  };

  return {
    matches,
    isLoading,
    error: error?.message || null,
    refetch,
    removeMatch: removeMatchMutation_.mutate,
    isRemovingMatch: removeMatchMutation_.isPending,
    getOtherUser,
    getMatchByUserId,
  };
};
