import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import { useUserProfile, useUpdateUserProfile } from "./useUserProfile";

export const useAuth = () => {
  const {
    user,
    isLoading,
    isAuthenticated,
    error,
    loginWithGoogle,
    logout,
    loadSession,
    clearError,
  } = useAuthStore();

  // Cargar sesión al inicializar
  useEffect(() => {
    console.log("🔄 useAuth: Loading session on mount");
    loadSession();
  }, [loadSession]);

  return {
    // Estado de autenticación
    user,
    isLoading,
    isAuthenticated,
    error,

    // Acciones de autenticación
    loginWithGoogle,
    logout,
    clearError,
  };
};

// Hook separado para gestión de perfil de usuario autenticado
export const useCurrentUserProfile = () => {
  const { user, isAuthenticated } = useAuth();
  const updateUserProfile = useUpdateUserProfile();

  // Obtener perfil completo del usuario actual
  const {
    data: userProfile,
    isLoading: isLoadingProfile,
    error: profileError,
    refetch: refetchProfile,
  } = useUserProfile({
    userId: user?.id || "",
    targetUserId: user?.id,
  });

  // Función para actualizar perfil
  const updateProfile = async (updates: any) => {
    if (!user?.id) {
      throw new Error("Usuario no autenticado");
    }

    return updateUserProfile.mutateAsync({
      userId: user.id,
      updates,
    });
  };

  return {
    // Estado del perfil
    userProfile: userProfile || user, // Fallback al user básico si no hay perfil completo
    isLoading: isLoadingProfile,
    error: profileError,

    // Acciones del perfil
    updateProfile,
    refetchProfile,
    isUpdating: updateUserProfile.isPending,
  };
};

export default useAuth;
