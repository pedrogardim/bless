import { usePathname } from 'expo-router';
import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { checkScreenAsSeen, updateBadgeCounter } from 'store/appStatusSlice';
import { useLazyGetReceivedLikesQuery } from 'store/relationApi';
import { useCurrentUser } from 'modules/user/useCurrentUser';
import { trpc } from 'modules/common/trpc';

const screensToCheck = ['matches', 'likesReceived', 'feed'];

const useBadgeCounter = () => {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const { lastSeenTimestamps } = useSelector(
    (state: any) => state.appStatus.appStatus
  );
  const appUser = useCurrentUser();

  const { refetch: refetchMatches, data: matches } =
    trpc.match.getByUserId.useQuery(appUser._id);
  const [refetchRecevedLikes, likesReceived] = useLazyGetReceivedLikesQuery();

  const checkNew = useCallback(
    (arr: any[], type: string) => {
      const lastSeen = lastSeenTimestamps || {};
      if (!arr) return;
      const count = arr.filter(
        item => +new Date(item.createdAt) > lastSeen[type]
      ).length;
      dispatch(updateBadgeCounter({ badge: type, count }));
    },
    [lastSeenTimestamps]
  );

  useEffect(() => {
    if (appUser._id) {
      refetchMatches(appUser._id);
      refetchRecevedLikes(appUser._id);
    }
  }, [appUser._id]);

  useEffect(() => {
    checkNew(matches?.currentData as any[], 'matches');
  }, [matches]);

  useEffect(() => {
    checkNew(likesReceived?.currentData as any[], 'likesReceived');
  }, [likesReceived]);

  useEffect(() => {
    screensToCheck.forEach(screen => {
      if (pathname.includes(screen)) {
        dispatch(checkScreenAsSeen(screen));
      }
    });
  }, [pathname]);
};

export default useBadgeCounter;
