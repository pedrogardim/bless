import { usePathname } from 'expo-router';
import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { checkScreenAsSeen, updateBadgeCounter } from 'store/appStatusSlice';
import { useLazyGetUserMatchesQuery } from 'store/matchApi';
import { useLazyGetMyFeedQuery } from 'store/postsApi';
import { useLazyGetReceivedLikesQuery } from 'store/relationApi';

const screensToCheck = ['matches', 'likesReceived', 'feed'];

const useBadgeCounter = () => {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const { lastSeenTimestamps } = useSelector(
    (state: any) => state.appStatus.appStatus
  );
  const { appUser } = useSelector(state => state.appUser);

  const [refetchMatches, matches] = useLazyGetUserMatchesQuery();
  const [refetchRecevedLikes, likesReceived] = useLazyGetReceivedLikesQuery();
  const [refetchFeed, feed] = useLazyGetMyFeedQuery();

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
      refetchFeed(appUser._id);
    }
  }, [appUser._id]);

  useEffect(() => {
    checkNew(matches?.currentData as any[], 'matches');
  }, [matches]);

  useEffect(() => {
    checkNew(likesReceived?.currentData as any[], 'likesReceived');
  }, [likesReceived]);

  useEffect(() => {
    checkNew(feed?.currentData as any[], 'feed');
  }, [feed]);

  useEffect(() => {
    screensToCheck.forEach(screen => {
      if (pathname.includes(screen)) {
        dispatch(checkScreenAsSeen(screen));
      }
    });
  }, [pathname]);
};

export default useBadgeCounter;
