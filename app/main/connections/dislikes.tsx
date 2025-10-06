import React from "react";
import { View } from "react-native";
import moment from "moment";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { ScrollContainer, Text, UserPhoto } from "uikit";
import { NoResults, LoadingIndicator, CustomRefreshControl } from "components";
import { isUserGold } from "utils/planUtils";
import { useAppUserSelector } from "hooks/useAppUser";
import { useRelations } from "hooks/useRelations";

export default function Dislikes() {
  const { t } = useTranslation();
  const router = useRouter();
  const { appUser } = useAppUserSelector();
  const { dislikes, isLoadingDislikes, undoLastSwipe } = useRelations();

  const onItemPress = async (id: string) => {
    router.push({
      pathname: "/modal/userprofile",
      params: { userProfileId: id, screen: "dislikes" },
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

  if (isLoadingDislikes) {
    return <LoadingIndicator showBackground={false} />;
  }

  return (
    <ScrollContainer
      refreshControl={<CustomRefreshControl refreshing={isLoadingDislikes} onRefresh={() => {}} />}
      className="p-4"
    >
      {(!dislikes || dislikes.length === 0) && <NoResults variant="dislikes" />}
      {dislikes && dislikes.length > 0 && (
        <>
          <Text className="text-gray-3 text-center mb-4">{t("connections.dislikes")}</Text>
          <View className="flex-row flex-wrap">
            {(dislikes as any[]).map((relation: any) => (
              <UserPhoto
                key={relation.id}
                source={{
                  uri: relation.target_user?.images?.[0] || relation.target_user?.profileImage,
                }}
                label={moment(relation.created_at).format("DD/MM/YYYY")}
                className="mb-6 basis-1/3 px-1"
                buttonIcon="undo"
                onPress={() => onItemPress(relation.target_user_id)}
                onButtonPress={() => onUndoPress(relation.target_user_id)}
              />
            ))}
          </View>
        </>
      )}
    </ScrollContainer>
  );
}
