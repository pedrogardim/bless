import { create } from "zustand";
import { persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface AppStatusState {
  // Estado de onboarding
  onboardingCompleted: boolean;


  // Sistema de badges y navegación
  lastSeenTimestamps: Record<string, number>;
  badgeCounters: Record<string, number>;

  // Datos personalizados (para futuras extensiones)
  customData: Record<string, any>;

  // Acciones
  setAppStatusVar: (key: string, value: any) => void;
  checkScreenAsSeen: (screen: string) => void;
  updateBadgeCounter: (badge: string, count: number) => void;
  clearAppStatus: () => void;

  // Acciones específicas
  setOnboardingCompleted: (completed: boolean) => void;
}

const initialState = {
  onboardingCompleted: false,
  lastSeenTimestamps: {},
  badgeCounters: {},
  customData: {},
};

export const useAppStatusStore = create<AppStatusState>()(
  persist(
    (set, get) => ({
      ...initialState,

      // Acción genérica para establecer cualquier variable
      setAppStatusVar: (key: string, value: any) => {
        set((state) => ({
          ...state,
          [key]: value,
        }));
      },

      // Marcar una pantalla como vista
      checkScreenAsSeen: (screen: string) => {
        set((state) => ({
          lastSeenTimestamps: {
            ...state.lastSeenTimestamps,
            [screen]: Date.now(),
          },
          badgeCounters: {
            ...state.badgeCounters,
            [screen]: 0,
          },
        }));
      },

      // Actualizar contador de badge
      updateBadgeCounter: (badge: string, count: number) => {
        set((state) => ({
          badgeCounters: {
            ...state.badgeCounters,
            [badge]: count,
          },
        }));
      },

      // Limpiar todo el estado
      clearAppStatus: () => {
        set(initialState);
      },

      // Acciones específicas para mejor tipado
      setOnboardingCompleted: (completed: boolean) => {
        set({ onboardingCompleted: completed });
      },

    }),
    {
      name: "app-status-storage",
      storage: {
        getItem: async (name: string) => {
          const value = await AsyncStorage.getItem(name);
          return value ? JSON.parse(value) : null;
        },
        setItem: async (name: string, value: any) => {
          await AsyncStorage.setItem(name, JSON.stringify(value));
        },
        removeItem: async (name: string) => {
          await AsyncStorage.removeItem(name);
        },
      },
      // Solo persistir el estado, no las funciones
      partialize: (state) => ({
        onboardingCompleted: state.onboardingCompleted,
        lastSeenTimestamps: state.lastSeenTimestamps,
        badgeCounters: state.badgeCounters,
        customData: state.customData,
      }),
    }
  )
);

// Selectores útiles para componentes
export const useOnboardingCompleted = () => useAppStatusStore((state) => state.onboardingCompleted);

export const useBadgeCounters = () => useAppStatusStore((state) => state.badgeCounters);

export const useLastSeenTimestamps = () => useAppStatusStore((state) => state.lastSeenTimestamps);

// Hook para obtener todo el estado (útil para migración)
export const useAppStatus = () =>
  useAppStatusStore((state) => ({
    onboardingCompleted: state.onboardingCompleted,
    lastSeenTimestamps: state.lastSeenTimestamps,
    badgeCounters: state.badgeCounters,
  }));
