import { useState } from "react";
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
  const [isLoading, setIsLoading] = useState(false);

  const createSwipe = async (
    targetUserId: string,
    swipeType: SwipeType
  ): Promise<{ isMatch: boolean; match?: Match }> => {
    try {
      setIsLoading(true);

      const user = await getCurrentUser();
      if (!user) {
        throw new Error("Usuario no autenticado");
      }

      // Crear la relación (swipe)
      const { data: relation, error: relationError } = await supabase
        .from("relations")
        .insert({
          user_id: user.id,
          target_user_id: targetUserId,
          swipe_type: swipeType,
        })
        .select()
        .single();

      if (relationError) {
        // Si ya existe la relación, actualizar
        if (relationError.code === "23505") {
          const { data: updatedRelation, error: updateError } = await supabase
            .from("relations")
            .update({ swipe_type: swipeType })
            .eq("user_id", user.id)
            .eq("target_user_id", targetUserId)
            .select()
            .single();

          if (updateError) throw updateError;
        } else {
          throw relationError;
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
          const { data: match, error: matchError } = await supabase
            .from("matches")
            .insert({
              user1_id: user.id < targetUserId ? user.id : targetUserId,
              user2_id: user.id < targetUserId ? targetUserId : user.id,
              is_instant: swipeType === "super_like" || mutualLike.swipe_type === "super_like",
            })
            .select(
              `
              *,
              user1:users!matches_user1_id_fkey(*),
              user2:users!matches_user2_id_fkey(*)
            `
            )
            .single();

          if (matchError) {
            // Si el match ya existe, obtenerlo
            if (matchError.code === "23505") {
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
            throw matchError;
          }

          return { isMatch: true, match };
        }
      }

      return { isMatch: false };
    } catch (error) {
      console.error("Error creating swipe:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const getMatches = async (): Promise<Match[]> => {
    try {
      const user = await getCurrentUser();
      if (!user) {
        throw new Error("Usuario no autenticado");
      }

      const { data: matches, error } = await supabase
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

      if (error) throw error;

      return matches || [];
    } catch (error) {
      console.error("Error fetching matches:", error);
      throw error;
    }
  };

  const getLikes = async (): Promise<any[]> => {
    try {
      const user = await getCurrentUser();
      if (!user) {
        throw new Error("Usuario no autenticado");
      }

      // Obtener usuarios que le dieron like al usuario actual
      const { data: likes, error } = await supabase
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

      return likes || [];
    } catch (error) {
      console.error("Error fetching likes:", error);
      throw error;
    }
  };

  const undoLastSwipe = async (): Promise<boolean> => {
    try {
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
        .eq("id", lastSwipe.id);

      if (deleteError) throw deleteError;

      // Si había un match, eliminarlo también
      if (lastSwipe.swipe_type === "like" || lastSwipe.swipe_type === "super_like") {
        const { error: matchDeleteError } = await supabase
          .from("matches")
          .delete()
          .or(
            `and(user1_id.eq.${user.id},user2_id.eq.${lastSwipe.target_user_id}),and(user1_id.eq.${lastSwipe.target_user_id},user2_id.eq.${user.id})`
          );

        if (matchDeleteError && matchDeleteError.code !== "PGRST116") {
          console.warn("Error deleting match:", matchDeleteError);
        }
      }

      return true;
    } catch (error) {
      console.error("Error undoing swipe:", error);
      throw error;
    }
  };

  return {
    createSwipe,
    getMatches,
    getLikes,
    undoLastSwipe,
    isLoading,
  };
};
