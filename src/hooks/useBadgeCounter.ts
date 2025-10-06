import { usePathname } from "expo-router";
import { useCallback, useEffect } from "react";
import { useLazyGetUserMatchesQuery } from "store/matchApi";
import { useLazyGetReceivedLikesQuery } from "store/relationApi";
import { useAppUserSelector } from "./useAppUser";
import { useBadgeSystem } from "./useAppStatus";

const screensToCheck = ["matches", "likesReceived", "feed"];

const useBadgeCounter = () => {
  const pathname = usePathname();
  const { lastSeenTimestamps, markScreenAsSeen, updateBadgeCounter } = useBadgeSystem();
  const { appUser } = useAppUserSelector();

  const [refetchMatches, matches] = useLazyGetUserMatchesQuery();
  const [refetchRecevedLikes, likesReceived] = useLazyGetReceivedLikesQuery();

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
      refetchMatches(appUser.id);
      refetchRecevedLikes(appUser.id);
    }
  }, [appUser?.id]);

  useEffect(() => {
    checkNew(matches?.currentData as any[], "matches");
  }, [matches]);

  useEffect(() => {
    checkNew(likesReceived?.currentData as any[], "likesReceived");
  }, [likesReceived]);

  useEffect(() => {
    screensToCheck.forEach((screen) => {
      if (pathname.includes(screen)) {
        markScreenAsSeen(screen);
      }
    });
  }, [pathname, markScreenAsSeen]);
};

export default useBadgeCounter;
