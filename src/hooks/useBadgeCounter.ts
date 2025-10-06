import { usePathname } from "expo-router";
import { useCallback, useEffect } from "react";
import { useMatches } from "./useMatches";
import { useRelations } from "./useRelations";
import { useAppUserSelector } from "./useAppUser";
import { useBadgeSystem } from "./useAppStatus";

const screensToCheck = ["matches", "likesReceived", "feed"];

const useBadgeCounter = () => {
  const pathname = usePathname();
  const { lastSeenTimestamps, markScreenAsSeen, updateBadgeCounter } = useBadgeSystem();
  const { appUser } = useAppUserSelector();

  const { matches, refetch: refetchMatches } = useMatches();
  const { receivedLikes } = useRelations();

  const checkNew = useCallback(
    (arr: any[], type: string) => {
      const lastSeen = lastSeenTimestamps || {};
      if (!arr) return;
      const count = arr.filter((item) => +new Date(item.createdAt) > lastSeen[type]).length;
      updateBadgeCounter(type, count);
    },
    [lastSeenTimestamps]
  );

  useEffect(() => {
    if (appUser?.id) {
      refetchMatches();
      // React Query maneja la invalidación automáticamente para receivedLikes
    }
  }, [appUser?.id, refetchMatches]);

  useEffect(() => {
    checkNew(matches as any[], "matches");
  }, [matches, checkNew]);

  useEffect(() => {
    checkNew(receivedLikes as any[], "likesReceived");
  }, [receivedLikes, checkNew]);

  useEffect(() => {
    screensToCheck.forEach((screen) => {
      if (pathname.includes(screen)) {
        markScreenAsSeen(screen);
      }
    });
  }, [pathname, markScreenAsSeen]);
};

export default useBadgeCounter;
