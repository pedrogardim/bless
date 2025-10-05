import { usePathname } from "expo-router";
import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkScreenAsSeen, updateBadgeCounter } from "store/appStatusSlice";
import { useLazyGetUserMatchesQuery } from "store/matchApi";
import { useLazyGetReceivedLikesQuery } from "store/relationApi";
import { useAppUserSelector } from "./useAppUser";

const screensToCheck = ["matches", "likesReceived", "feed"];

const useBadgeCounter = () => {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const { lastSeenTimestamps } = useSelector((state: any) => state.appStatus.appStatus);
  const { appUser } = useAppUserSelector();

  const [refetchMatches, matches] = useLazyGetUserMatchesQuery();
  const [refetchRecevedLikes, likesReceived] = useLazyGetReceivedLikesQuery();

  const checkNew = useCallback(
    (arr: any[], type: string) => {
      const lastSeen = lastSeenTimestamps || {};
      if (!arr) return;
      const count = arr.filter((item) => +new Date(item.createdAt) > lastSeen[type]).length;
      dispatch(updateBadgeCounter({ badge: type, count }));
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
        dispatch(checkScreenAsSeen(screen));
      }
    });
  }, [pathname]);
};

export default useBadgeCounter;
