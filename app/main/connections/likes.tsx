import React from "react";
import { View } from "react-native";
import moment from "moment";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { ScrollContainer, Text, UserPhoto } from "uikit";
import { NoResults, LoadingIndicator, CustomRefreshControl } from "components";
import { useRelations } from "hooks/useRelations";
import { isUserGold } from "utils/planUtils";
import { RelationType } from "types";
import { useAppUserSelector } from "hooks/useAppUser";

export default function Likes() {
  const { t } = useTranslation();
  const router = useRouter();
  const { appUser } = useAppUserSelector();
  const { likes, isLoadingLikes, undoLastSwipe } = useRelations();

  const onItemPress = async (id: string, relationType: RelationType) => {
    router.push({
      pathname: "/modal/userprofile",
      params: { userProfileId: id, screen: "likes", relationType },
    });
  };

  const onUndoPress = async (userId: string) => {
    if (!isUserGold(appUser)) {
      router.push({
        pathname: "/modal/paywall",
        params: {
          title: t("connections.undoFreeModal.title"),
          text: t("connections.undoFreeModal.text"),
        },
      });
      return;
    }
    try {
      await undoLastSwipe();
    } catch (error) {
      console.error("Error undoing swipe:", error);
    }
  };

  if (isLoadingLikes) {
    return <LoadingIndicator showBackground={false} />;
  }

  return (
    <ScrollContainer
      refreshControl={<CustomRefreshControl refreshing={isLoadingLikes} onRefresh={() => {}} />}
      className="p-4"
    >
      {(!likes || likes.length === 0) && <NoResults variant="likes" />}
      {likes && likes.length > 0 && (
        <>
          <Text className="text-gray-3 text-center mb-4">{t("connections.likes")}</Text>
          <View className="flex-row flex-wrap">
            {(likes as any[]).map((relation: any) => (
              <UserPhoto
                key={relation.id}
                source={{
                  uri: relation.target_user?.images?.[0] || relation.target_user?.profileImage,
                }}
                label={moment(relation.created_at).format("DD/MM/YYYY")}
                className="mb-6 basis-1/3 px-1"
                buttonIcon="undo"
                onPress={() =>
                  onItemPress(relation.target_user_id, relation.swipe_type as RelationType)
                }
                onButtonPress={() => onUndoPress(relation.target_user_id)}
              />
            ))}
          </View>
        </>
      )}
    </ScrollContainer>
  );
}
