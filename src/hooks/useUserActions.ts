import { useState } from "react";
import { supabase } from "../lib/supabase";
import { getCurrentUser } from "../lib/supabase";

export const useUserActions = () => {
  const [isLoading, setIsLoading] = useState(false);

  const reportUser = async (
    targetUserId: string,
    reason: string,
    description?: string,
    matchId?: string
  ) => {
    try {
      setIsLoading(true);

      const user = await getCurrentUser();
      if (!user) {
        throw new Error("Usuario no autenticado");
      }

      const { data, error } = await supabase
        .from("reports")
        .insert({
          reporter_id: user.id,
          reported_user_id: targetUserId,
          reason,
          description,
        })
        .select()
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error("Error reporting user:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const blockUser = async (targetUserId: string) => {
    try {
      setIsLoading(true);

      const user = await getCurrentUser();
      if (!user) {
        throw new Error("Usuario no autenticado");
      }

      // Crear una relación de dislike para bloquear
      const { data, error } = await supabase
        .from("relations")
        .upsert({
          user_id: user.id,
          target_user_id: targetUserId,
          swipe_type: "dislike",
        })
        .select()
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error("Error blocking user:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const unblockUser = async (targetUserId: string) => {
    try {
      setIsLoading(true);

      const user = await getCurrentUser();
      if (!user) {
        throw new Error("Usuario no autenticado");
      }

      // Eliminar la relación de dislike
      const { error } = await supabase
        .from("relations")
        .delete()
        .eq("user_id", user.id)
        .eq("target_user_id", targetUserId);

      if (error) throw error;

      return true;
    } catch (error) {
      console.error("Error unblocking user:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteMatch = async (matchId: string) => {
    try {
      setIsLoading(true);

      const { error } = await supabase.from("matches").update({ deleted: true }).eq("id", matchId);

      if (error) throw error;

      return true;
    } catch (error) {
      console.error("Error deleting match:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const getBlockedUsers = async () => {
    try {
      const user = await getCurrentUser();
      if (!user) {
        throw new Error("Usuario no autenticado");
      }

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
    } catch (error) {
      console.error("Error fetching blocked users:", error);
      throw error;
    }
  };

  const isUserBlocked = async (targetUserId: string) => {
    try {
      const user = await getCurrentUser();
      if (!user) {
        return false;
      }

      const { data, error } = await supabase
        .from("relations")
        .select("id")
        .eq("user_id", user.id)
        .eq("target_user_id", targetUserId)
        .eq("swipe_type", "dislike")
        .single();

      if (error && error.code !== "PGRST116") {
        throw error;
      }

      return !!data;
    } catch (error) {
      console.error("Error checking if user is blocked:", error);
      return false;
    }
  };

  return {
    reportUser,
    blockUser,
    unblockUser,
    deleteMatch,
    getBlockedUsers,
    isUserBlocked,
    isLoading,
  };
};
