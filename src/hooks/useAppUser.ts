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
    updateUser,
    clearError,
    loadUser,
    updateUserEnergy,
    logoutUser,
    deleteUser,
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

    // Funciones de usuario
    loadUser,
    updateUser,
    updateUserEnergy,
    logoutUser,
    deleteUser,

    // Funciones de compatibilidad con Redux
    setUser: (userData: AuthUser) => {
      // Esta función se mantiene para compatibilidad pero ahora usa updateUser
      if (user) {
        updateUser(userData);
      }
    },
    setUserEnergy: (energyLevel: number) => {
      // Esta función se mantiene para compatibilidad pero ahora usa updateUserEnergy
      updateUserEnergy(energyLevel);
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
