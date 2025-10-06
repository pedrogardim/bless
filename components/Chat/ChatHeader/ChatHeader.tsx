import React, { useState } from "react";
import { View, TouchableOpacity } from "react-native";
import { useActionSheet } from "@expo/react-native-action-sheet";
import { useTranslation } from "react-i18next";

import { useRouter } from "expo-router";
import { ButtonIcon, Modal, Text, UserPhoto } from "uikit";

import { useUserProfile } from "../../../src/hooks/useUserProfile";
import { useLazyGetUserMatchesQuery } from "store/matchApi";
import useRelation from "modules/relation/application/useRelation";

interface ChatHeaderProps {
  matchId: string;
  userId: string;
  connectedUserId: string;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ matchId, userId, connectedUserId }) => {
  const { t } = useTranslation();
  const { showActionSheetWithOptions } = useActionSheet();
  const { onMatchRemove } = useRelation();
  const [openDeleteChatModal, setOpenDeleteChatModal] = useState(false);
  const [refetchMatches] = useLazyGetUserMatchesQuery();

  const { data: userProfile } = useUserProfile({
    userId: connectedUserId,
    targetUserId: userId,
  });

  const router = useRouter();

  const onHeaderPress = () => {
    router.push({
      pathname: "/modal/userprofile",
      params: { userProfileId: connectedUserId, hideActionBar: true },
    });
  };

  const openMenuOptions = () => {
    const options = [t("chat.deleteChat"), t("ui.cancel")];

    showActionSheetWithOptions(
      { options, destructiveButtonIndex: 1, cancelButtonIndex: 2 },
      (selectedIndex) => {
        switch (selectedIndex) {
          case 0:
            setOpenDeleteChatModal(true);
            return;

          default:
            return;
        }
      }
    );
  };

  return (
    <>
      <View className="flex-row items-center border-b border-gray-0 pb-2 -mt-3">
        <ButtonIcon
          icon="chevron-left"
          onPress={() => router.replace("/main/chatList")}
          size="small"
        />
        <TouchableOpacity className="flex-row grow items-center" onPress={onHeaderPress}>
          <UserPhoto
            source={{ uri: (userProfile?.images as string[])?.[0] }}
            className="h-10 w-10 rounded-full mx-2"
          />

          <Text bold size="h4">
            {userProfile?.first_name || ""}
          </Text>
        </TouchableOpacity>
        <ButtonIcon icon="dots-vertical" onPress={openMenuOptions} size="small" />
      </View>
      <Modal
        show={openDeleteChatModal}
        title={t("chat.deleteChatModal.title")}
        text={t("chat.deleteChatModal.text")}
        onClose={() => setOpenDeleteChatModal(false)}
        ctaPrimary={{
          label: t("chat.deleteChatModal.ctaLabel"),
          onPress: async () => {
            await onMatchRemove(matchId, connectedUserId);
            refetchMatches(userId);
            setOpenDeleteChatModal(false);
            router.back();
          },
        }}
        ctaSecondary={{
          label: t("ui.cancel"),
          onPress: () => setOpenDeleteChatModal(false),
        }}
        variant="warning"
      />
    </>
  );
};

export default ChatHeader;
