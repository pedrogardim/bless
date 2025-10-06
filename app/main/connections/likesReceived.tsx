import React, { useState } from "react";
import { useRouter } from "expo-router";
import { View } from "react-native";
import { useTranslation } from "react-i18next";
import { Modal, ScrollContainer, Text, UserPhoto } from "uikit";
import { NoResults, LoadingIndicator, CustomRefreshControl } from "components";
import useSwipeLimit from "hooks/useSwipeLimit";
import { useRelations } from "hooks/useRelations";
import { isUserGold } from "utils/planUtils";
import { useAppUserSelector } from "hooks/useAppUser";

export default function LikesReceived() {
  const router = useRouter();
  const { t } = useTranslation();
  const { consumeSwipe } = useSwipeLimit();
  const { appUser } = useAppUserSelector();

  const [openAlertModal, setOpenAlertModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  const { receivedLikes, isLoadingReceivedLikes } = useRelations();

  const onItemPress = (userId: string) => {
    if (!isUserGold(appUser)) {
      setSelectedUser(userId);
      setOpenAlertModal(true);
    } else {
      openUserProfile(userId);
    }
  };

  const openUserProfile = (userId: string) => {
    if (!consumeSwipe()) return;
    setOpenAlertModal(false);
    router.push({
      pathname: "/modal/userprofile",
      params: { userProfileId: userId, screen: "likesReceived" },
    });
  };

  if (isLoadingReceivedLikes) {
    return <LoadingIndicator showBackground={false} />;
  }

  return (
    <>
      <ScrollContainer
        refreshControl={
          <CustomRefreshControl refreshing={isLoadingReceivedLikes} onRefresh={() => {}} />
        }
        className="p-4"
      >
        {(!receivedLikes || receivedLikes.length === 0) && <NoResults variant="likesReceived" />}
        {receivedLikes && receivedLikes.length > 0 && (
          <>
            <Text className="text-gray-3 text-center mb-4">{t("connections.likesReceived")}</Text>
            <View className="flex-row flex-wrap">
              {(receivedLikes as any[]).map((relation: any) => (
                <UserPhoto
                  blur={!isUserGold(appUser)}
                  instantConnect={relation.swipe_type === "super_like"}
                  isOnline={relation.user?.isOnline}
                  key={relation.user?.id}
                  source={{ uri: relation.user?.images?.[0] || relation.user?.profileImage }}
                  label={isUserGold(appUser) && relation.user?.name}
                  className="mb-6 basis-1/2 px-1"
                  onPress={() => onItemPress(relation.user?.id)}
                />
              ))}
            </View>
          </>
        )}
      </ScrollContainer>
      <Modal
        show={openAlertModal}
        title={t("connections.likesReceivedFreeModal.title")}
        text={t("connections.likesReceivedFreeModal.text")}
        ctaSecondary={{
          label: t("connections.likesReceivedFreeModal.cancel"),
          onPress: () => setOpenAlertModal(false),
        }}
        ctaPrimary={{
          label: t("connections.likesReceivedFreeModal.ok"),
          onPress: () => openUserProfile(selectedUser as string),
        }}
      />
    </>
  );
}
