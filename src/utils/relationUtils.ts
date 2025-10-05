// Utilidades para relaciones - Migrado a Supabase
// Este archivo se puede eliminar ya que la funcionalidad está en useUserActions

import { supabase } from "../lib/supabase";

export const removeMatch = async (matchId: string) => {
  try {
    const { error } = await supabase.from("matches").update({ deleted: true }).eq("id", matchId);

    if (error) throw error;
    return matchId;
  } catch (err) {
    console.error("Error removing match:", err);
    throw new Error("Error al eliminar match");
  }
};
