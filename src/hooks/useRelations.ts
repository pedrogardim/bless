import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";
import { getCurrentUser } from "../lib/supabase";

export type SwipeType = "like" | "dislike" | "super_like";

export interface Match {
  id: string;
  user1_id: string;
  user2_id: string;
  created_at: string;
  is_instant: boolean;
  user1?: any;
  user2?: any;
}

export const useRelations = () => {
  const queryClient = useQueryClient();

  // Query para obtener likes recibidos
  const { data: receivedLikes, isLoading: isLoadingReceivedLikes } = useQuery({
    queryKey: ["relations", "receivedLikes"],
    queryFn: async () => {
      const user = await getCurrentUser();
      if (!user) return [];

      const { data, error } = await supabase
        .from("relations")
        .select(
          `
          *,
          user:users!relations_user_id_fkey(*)
        `
        )
        .eq("target_user_id", user.id)
        .in("swipe_type", ["like", "super_like"]);

      if (error) throw error;
      return data || [];
    },
    staleTime: 2 * 60 * 1000, // 2 minutos
  });

  // Query para obtener likes dados
  const { data: likes, isLoading: isLoadingLikes } = useQuery({
    queryKey: ["relations", "likes"],
    queryFn: async () => {
      const user = await getCurrentUser();
      if (!user) return [];

      const { data, error } = await supabase
        .from("relations")
        .select(
          `
          *,
          target_user:users!relations_target_user_id_fkey(*)
        `
        )
        .eq("user_id", user.id)
        .eq("swipe_type", "like");

      if (error) throw error;
      return data || [];
    },
    staleTime: 2 * 60 * 1000,
  });

  // Query para obtener dislikes dados
  const { data: dislikes, isLoading: isLoadingDislikes } = useQuery({
    queryKey: ["relations", "dislikes"],
    queryFn: async () => {
      const user = await getCurrentUser();
      if (!user) return [];

      const { data, error } = await supabase
        .from("relations")
        .select(
          `
          *,
          target_user:users!relations_target_user_id_fkey(*)
        `
        )
        .eq("user_id", user.id)
        .eq("swipe_type", "dislike");

      if (error) throw error;
      return data || [];
    },
    staleTime: 2 * 60 * 1000,
  });

  // Mutación para crear swipe
  const createSwipeMutation = useMutation({
    mutationFn: async ({
      targetUserId,
      swipeType,
    }: {
      targetUserId: string;
      swipeType: SwipeType;
    }) => {
      const user = await getCurrentUser();
      if (!user) {
        throw new Error("Usuario no autenticado");
      }

      // Usar la función helper existente de supabase.ts
      const relation = await supabase
        .from("relations")
        .insert({
          user_id: user.id,
          target_user_id: targetUserId,
          swipe_type: swipeType,
        } as any)
        .select()
        .single();

      if (relation.error) {
        // Si ya existe la relación, actualizar
        if (relation.error.code === "23505") {
          const updatedRelation = await supabase
            .from("relations")
            .update({ swipe_type: swipeType } as any)
            .eq("user_id", user.id)
            .eq("target_user_id", targetUserId)
            .select()
            .single();

          if (updatedRelation.error) throw updatedRelation.error;
        } else {
          throw relation.error;
        }
      }

      // Si es un like o super_like, verificar si hay match
      if (swipeType === "like" || swipeType === "super_like") {
        const { data: mutualLike, error: mutualLikeError } = await supabase
          .from("relations")
          .select("*")
          .eq("user_id", targetUserId)
          .eq("target_user_id", user.id)
          .in("swipe_type", ["like", "super_like"])
          .single();

        if (mutualLikeError && mutualLikeError.code !== "PGRST116") {
          throw mutualLikeError;
        }

        // Si hay like mutuo, crear match
        if (mutualLike) {
          const match = await supabase
            .from("matches")
            .insert({
              user1_id: user.id < targetUserId ? user.id : targetUserId,
              user2_id: user.id < targetUserId ? targetUserId : user.id,
              is_instant:
                swipeType === "super_like" || (mutualLike as any).swipe_type === "super_like",
            } as any)
            .select(
              `
            *,
            user1:users!matches_user1_id_fkey(*),
            user2:users!matches_user2_id_fkey(*)
          `
            )
            .single();

          if (match.error) {
            // Si el match ya existe, obtenerlo
            if (match.error.code === "23505") {
              const { data: existingMatch, error: getMatchError } = await supabase
                .from("matches")
                .select(
                  `
                  *,
                  user1:users!matches_user1_id_fkey(*),
                  user2:users!matches_user2_id_fkey(*)
                `
                )
                .or(
                  `and(user1_id.eq.${user.id},user2_id.eq.${targetUserId}),and(user1_id.eq.${targetUserId},user2_id.eq.${user.id})`
                )
                .eq("deleted", false)
                .single();

              if (getMatchError) throw getMatchError;
              return { isMatch: true, match: existingMatch };
            }
            throw match.error;
          }

          return { isMatch: true, match: match.data };
        }
      }

      return { isMatch: false };
    },
    onSuccess: () => {
      // Invalidar queries relacionadas
      queryClient.invalidateQueries({ queryKey: ["relations"] });
      queryClient.invalidateQueries({ queryKey: ["matches"] });
    },
  });

  // Mutación para deshacer último swipe
  const undoLastSwipeMutation = useMutation({
    mutationFn: async (): Promise<boolean> => {
      const user = await getCurrentUser();
      if (!user) {
        throw new Error("Usuario no autenticado");
      }

      // Obtener el último swipe del usuario
      const { data: lastSwipe, error: getSwipeError } = await supabase
        .from("relations")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .single();

      if (getSwipeError) {
        if (getSwipeError.code === "PGRST116") {
          return false; // No hay swipes para deshacer
        }
        throw getSwipeError;
      }

      // Eliminar el swipe
      const { error: deleteError } = await supabase
        .from("relations")
        .delete()
        .eq("id", (lastSwipe as any).id);

      if (deleteError) throw deleteError;

      // Si había un match, eliminarlo también
      if (
        (lastSwipe as any).swipe_type === "like" ||
        (lastSwipe as any).swipe_type === "super_like"
      ) {
        const { error: matchDeleteError } = await supabase
          .from("matches")
          .delete()
          .or(
            `and(user1_id.eq.${user.id},user2_id.eq.${
              (lastSwipe as any).target_user_id
            }),and(user1_id.eq.${(lastSwipe as any).target_user_id},user2_id.eq.${user.id})`
          );

        if (matchDeleteError && matchDeleteError.code !== "PGRST116") {
          console.warn("Error deleting match:", matchDeleteError);
        }
      }

      return true;
    },
    onSuccess: () => {
      // Invalidar queries relacionadas
      queryClient.invalidateQueries({ queryKey: ["relations"] });
      queryClient.invalidateQueries({ queryKey: ["matches"] });
    },
  });

  // Funciones helper para compatibilidad con el código existente
  const createSwipe = async (targetUserId: string, swipeType: SwipeType) => {
    return createSwipeMutation.mutateAsync({ targetUserId, swipeType });
  };

  const undoLastSwipe = async () => {
    return undoLastSwipeMutation.mutateAsync();
  };

  return {
    // Datos de las queries
    receivedLikes,
    likes,
    dislikes,

    // Estados de carga
    isLoading: isLoadingReceivedLikes || isLoadingLikes || isLoadingDislikes,
    isLoadingReceivedLikes,
    isLoadingLikes,
    isLoadingDislikes,

    // Funciones de mutación
    createSwipe,
    undoLastSwipe,

    // Mutaciones directas para uso avanzado
    createSwipeMutation,
    undoLastSwipeMutation,

    // Estados de mutación
    isCreatingSwipe: createSwipeMutation.isPending,
    isUndoingSwipe: undoLastSwipeMutation.isPending,
  };
};
