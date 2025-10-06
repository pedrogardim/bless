import { useAppStatusStore } from "../store/appStatusStore";

// Hook principal que reemplaza el useSelector de Redux
export const useAppStatus = () => {
  const {
    onboardingCompleted,
    nextClaim,
    lowEnergyFreeModalShown,
    lowEnergyGoldModalShown,
    lastSeenTimestamps,
    badgeCounters,
    setAppStatusVar,
    checkScreenAsSeen,
    updateBadgeCounter,
    clearAppStatus,
    setOnboardingCompleted,
    setNextClaim,
    setLowEnergyModalsShown,
  } = useAppStatusStore();

  return {
    // Estado (compatible con la estructura anterior)
    appStatus: {
      onboardingCompleted,
      nextClaim,
      lowEnergyFreeModalShown,
      lowEnergyGoldModalShown,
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
    setNextClaim,
    setLowEnergyModalsShown,
  };
};

// Hook para obtener solo el estado (sin acciones)
export const useAppStatusState = () => {
  return useAppStatusStore((state) => ({
    onboardingCompleted: state.onboardingCompleted,
    nextClaim: state.nextClaim,
    lowEnergyFreeModalShown: state.lowEnergyFreeModalShown,
    lowEnergyGoldModalShown: state.lowEnergyGoldModalShown,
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
    setNextClaim,
    setLowEnergyModalsShown,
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
    setNextClaim,
    setLowEnergyModalsShown,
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

export const useEnergyStatus = () => {
  const { nextClaim, lowEnergyFreeModalShown, lowEnergyGoldModalShown } = useAppStatusStore();
  const { setNextClaim, setLowEnergyModalsShown } = useAppStatusStore();

  return {
    nextClaim,
    lowEnergyFreeModalShown,
    lowEnergyGoldModalShown,
    setNextClaim,
    setLowEnergyModalsShown,
    markFreeModalShown: () => setLowEnergyModalsShown(true, lowEnergyGoldModalShown),
    markGoldModalShown: () => setLowEnergyModalsShown(lowEnergyFreeModalShown, true),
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
