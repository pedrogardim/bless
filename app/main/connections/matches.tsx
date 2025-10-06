import React from "react";
import { useRouter } from "expo-router";
import { View } from "react-native";
import { useTranslation } from "react-i18next";
import { useMatches } from "hooks/useMatches";
import { NoResults, LoadingIndicator, CustomRefreshControl } from "components";
import { ScrollContainer, Text, UserPhoto } from "uikit";
import { useAppUserSelector } from "hooks/useAppUser";

export default function Matches() {
  const { t } = useTranslation();
  const router = useRouter();
  const { appUser } = useAppUserSelector();
  const { matches, isLoading, refetch } = useMatches();

  const onItemPress = async (id: string, matchId: string) => {
    router.push({
      pathname: "/modal/userprofile",
      params: { userProfileId: id, screen: "matches", matchId },
    });
  };

  if (isLoading) {
    return <LoadingIndicator showBackground={false} />;
  }

  return (
    <ScrollContainer
      refreshControl={<CustomRefreshControl refreshing={isLoading} onRefresh={refetch} />}
      className="p-4"
    >
      {matches?.length === 0 && <NoResults variant="matches" />}
      {matches?.length > 0 && (
        <>
          <Text className="text-gray-3 text-center mb-4">{t("connections.match")}</Text>
          <View className="flex-row flex-wrap">
            {matches.map((match) => {
              // Obtener el otro usuario del match
              const otherUser = appUser?.id === match.user1.id ? match.user2 : match.user1;
              return (
                <UserPhoto
                  instantConnect={match.isInstant}
                  isOnline={false} // TODO: implementar estado online
                  key={otherUser.id}
                  source={{ uri: otherUser.images[0] }}
                  label={`${otherUser.firstName} ${otherUser.lastName || ""}`.trim()}
                  className="mb-6 basis-1/2 px-1"
                  onPress={() => onItemPress(otherUser.id, match.id)}
                />
              );
            })}
          </View>
        </>
      )}
    </ScrollContainer>
  );
}
