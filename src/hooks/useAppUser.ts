import { useAuthStore, AuthUser } from "../store/authStore";

/**
 * Hook personalizado que combina funcionalidades de autenticación y usuario
 */
export const useAppUser = () => {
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

  return {
    // Estado del usuario
    appUser: user,
    user,
    isLoading,
    isAuthenticated,
    error,

    // Funciones de autenticación
    loginWithGoogle,
    logout,
    loadSession,
    clearError,

    // Funciones de compatibilidad con Redux (deprecated - usar useCurrentUserProfile)
    setUser: (userData: AuthUser) => {
      console.warn("setUser is deprecated. Use useCurrentUserProfile().updateProfile instead");
    },
    setUserEnergy: (energyLevel: number) => {
      console.warn(
        "setUserEnergy is deprecated. Use useCurrentUserProfile().updateProfile instead"
      );
    },
  };
};

/**
 * Hook simplificado solo para obtener datos del usuario
 * Equivalente a useSelector(state => state.appUser) de Redux
 */
export const useAppUserSelector = () => {
  const { user, isLoading, isAuthenticated, error } = useAuthStore();

  return {
    appUser: user,
    user,
    isLoading,
    isAuthenticated,
    error,
  };
};

export default useAppUser;
