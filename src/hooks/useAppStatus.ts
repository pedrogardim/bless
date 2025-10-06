import { useAppStatusStore } from "../store/appStatusStore";

// Hook principal que reemplaza el useSelector de Redux
export const useAppStatus = () => {
  const {
    onboardingCompleted,
    lastSeenTimestamps,
    badgeCounters,
    setAppStatusVar,
    checkScreenAsSeen,
    updateBadgeCounter,
    clearAppStatus,
    setOnboardingCompleted,
  } = useAppStatusStore();

  return {
    // Estado (compatible con la estructura anterior)
    appStatus: {
      onboardingCompleted,
      lastSeenTimestamps,
      badgeCounters,
    },

    // Acciones (compatible con dispatch)
    setAppStatusVar: (payload: { key: string; value: any }) => {
      setAppStatusVar(payload.key, payload.value);
    },

    checkScreenAsSeen,
    updateBadgeCounter: (payload: { badge: string; count: number }) => {
      updateBadgeCounter(payload.badge, payload.count);
    },
    clearAppStatus,

    // Acciones específicas con mejor tipado
    setOnboardingCompleted,
  };
};

// Hook para obtener solo el estado (sin acciones)
export const useAppStatusState = () => {
  return useAppStatusStore((state) => ({
    onboardingCompleted: state.onboardingCompleted,
    lastSeenTimestamps: state.lastSeenTimestamps,
    badgeCounters: state.badgeCounters,
  }));
};

// Hook para obtener solo las acciones
export const useAppStatusActions = () => {
  const {
    setAppStatusVar,
    checkScreenAsSeen,
    updateBadgeCounter,
    clearAppStatus,
    setOnboardingCompleted,
  } = useAppStatusStore();

  return {
    setAppStatusVar: (payload: { key: string; value: any }) => {
      setAppStatusVar(payload.key, payload.value);
    },
    checkScreenAsSeen,
    updateBadgeCounter: (payload: { badge: string; count: number }) => {
      updateBadgeCounter(payload.badge, payload.count);
    },
    clearAppStatus,
    setOnboardingCompleted,
  };
};

// Hooks específicos para casos de uso comunes
export const useOnboarding = () => {
  const onboardingCompleted = useAppStatusStore((state) => state.onboardingCompleted);
  const setOnboardingCompleted = useAppStatusStore((state) => state.setOnboardingCompleted);

  return {
    onboardingCompleted,
    setOnboardingCompleted,
    markOnboardingCompleted: () => setOnboardingCompleted(true),
    resetOnboarding: () => setOnboardingCompleted(false),
  };
};


export const useBadgeSystem = () => {
  const { lastSeenTimestamps, badgeCounters } = useAppStatusStore();
  const { checkScreenAsSeen, updateBadgeCounter } = useAppStatusStore();

  return {
    lastSeenTimestamps,
    badgeCounters,
    checkScreenAsSeen,
    updateBadgeCounter: (badge: string, count: number) => updateBadgeCounter(badge, count),
    getBadgeCount: (badge: string) => badgeCounters[badge] || 0,
    markScreenAsSeen: (screen: string) => checkScreenAsSeen(screen),
  };
};
