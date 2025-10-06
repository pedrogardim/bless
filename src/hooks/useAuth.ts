import { useEffect, useRef, useState } from "react";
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

  const hasInitialized = useRef(false);
  const [isInitializing, setIsInitializing] = useState(true);

  // Cargar sesión al inicializar (solo una vez)
  useEffect(() => {
    if (!hasInitialized.current) {
      console.log("🔄 useAuth: Loading session on mount");
      hasInitialized.current = true;

      // Ejecutar loadSession con timeout de seguridad
      const initializeAuth = async () => {
        try {
          await loadSession();
        } catch (error) {
          console.error("❌ useAuth: Error loading session:", error);
        } finally {
          setIsInitializing(false);
        }
      };

      // Usar setTimeout para evitar bloqueos en el render inicial
      const initTimeout = setTimeout(initializeAuth, 100);

      return () => clearTimeout(initTimeout);
    }
  }, [loadSession]);

  // Fallback: si después de 15 segundos aún está cargando, forzar resolución
  useEffect(() => {
    const fallbackTimeout = setTimeout(() => {
      if (isLoading && isInitializing) {
        console.warn("⚠️ useAuth: Fallback timeout, forcing auth resolution");
        setIsInitializing(false);
      }
    }, 15000);

    return () => clearTimeout(fallbackTimeout);
  }, [isLoading, isInitializing]);

  return {
    // Estado de autenticación
    user,
    isLoading: isLoading && isInitializing, // Solo mostrar loading si está inicializando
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
