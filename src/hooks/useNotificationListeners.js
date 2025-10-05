import { useEffect, useRef } from "react";
import * as Notifications from "expo-notifications";
import { useRouter, usePathname, useRootNavigation } from "expo-router";
import { useQueryClient } from "@tanstack/react-query";
import { useAppUserSelector } from "./useAppUser";

const useNotificationsListeners = () => {
  const router = useRouter();
  const { appUser } = useAppUserSelector();
  const queryClient = useQueryClient();
  const notificationListener = useRef();
  const responseListener = useRef();
  const navigation = useRootNavigation();
  const pathname = usePathname();

  const routes = navigation.getState().routes;
  const navParams = routes[routes.length - 1].params;

  useEffect(() => {
    notificationListener.current = Notifications.addNotificationReceivedListener((notification) => {
      const { conversationId, userData, type } = notification.request?.content?.data || {};

      if (type === "match") {
        router.replace({
          pathname: "/modal/match",
          params: { userProfileId: userData._id, matchId: conversationId },
        });
        // Remover recomendación usando React Query
        queryClient.setQueryData(["recommendations"], (oldData) => {
          if (!oldData) return [];
          return oldData.filter((rec) => rec._id !== userData._id);
        });
      }
    });

    responseListener.current = Notifications.addNotificationResponseReceivedListener((response) => {
      const { conversationId, userData, type } = response.notification.request.content.data;

      switch (type) {
        case "message":
          router.push({
            pathname: "/chat",
            params: {
              matchId: conversationId,
              userId: userData._id,
            },
          });
          break;
        case "match":
          router.push({
            pathname: "/modal/match",
            params: { userProfileId: userData._id, matchId: conversationId },
          });
          break;
        case "likeReceived":
          router.push("/main/connections/likesReceived");
          break;
        case "dailyClaim":
          router.push("/modal/myenergy");
          break;
      }
    });

    return () => {
      Notifications.removeNotificationSubscription(notificationListener.current);
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, [appUser?.id, queryClient]);

  useEffect(() => {
    Notifications.setNotificationHandler({
      handleNotification: async (notification) => {
        const { conversationId } = notification.request?.content?.data || {};
        const isChatOpened = conversationId === navParams.matchId && pathname === "/chat";
        if (isChatOpened) {
          console.log(">>>NOTIFICATION PREVENTED");
          return {
            shouldShowAlert: false,
            shouldPlaySound: false,
            shouldSetBadge: false,
          };
        }
        return {
          shouldShowAlert: true,
          shouldPlaySound: true,
          shouldSetBadge: true,
        };
      },
      handleError: (notificationId, error) => {
        console.log(">>handleError", notificationId, error);
      },
    });
  }, [navParams, pathname]);
};

export default useNotificationsListeners;
