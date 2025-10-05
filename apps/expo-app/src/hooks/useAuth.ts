import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";

export const useAuth = () => {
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
  } = useAuthStore();

  // Cargar sesión al inicializar
  useEffect(() => {
    loadSession();
  }, [loadSession]);

  return {
    // Estado
    user,
    isLoading,
    isAuthenticated,
    error,

    // Acciones
    loginWithGoogle,
    logout,
    updateUser,
    clearError,
  };
};

export default useAuth;
