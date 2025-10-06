import React, { useState } from "react";
import { Dimensions, View } from "react-native";

import { useRouter, useLocalSearchParams } from "expo-router";
import { useSelector } from "react-redux";

import Swiper from "react-native-swiper";

import classNames from "classnames";
import { useTranslation } from "react-i18next";

import {
  Container,
  Text,
  Image,
  StatusTag,
  UserStatus,
  UserBadge,
  TagCloud,
  TextLink,
  ButtonIcon,
} from "uikit";

import {
  BlockUserModal,
  ConnectActionBarWrapper,
  ReportUserModal,
  LoadingIndicator,
} from "components";

import {
  useUserProfile,
  useIsUserOnline,
  UserProfile as UserProfileType,
} from "../../src/hooks/useUserProfile";
import { isUserGold } from "utils/planUtils";
import { useAppUserSelector } from "hooks/useAppUser";
import { birthdayToYearAge } from "utils/index";

export default function UserProfile() {
  const router = useRouter();
  const screenHeight = Dimensions.get("screen").height;
  const { t } = useTranslation();
  const { appUser } = useAppUserSelector();
  // const { userProfile } = useSelector(state => state.appStatus.appStatus);
  const [openBlockModal, setOpenBlockModal] = useState(false);
  const [openReportModal, setOpenReportModal] = useState(false);
  const params = useLocalSearchParams();
  const { userProfileId, hideActionBar } = params;

  const {
    data: userProfile,
    isLoading,
    error: profileError,
  } = useUserProfile({
    userId: userProfileId as string,
    targetUserId: appUser?.id,
  });

  const isUserOnline = +new Date() - +new Date(userProfile?.last_activity_at || "") <= 3600 * 1000;

  // Debug: mostrar errores en consola
  if (profileError) {
    console.error("❌ Profile error:", profileError);
  }

  if (isLoading) {
    return (
      <Container safeArea="none" className="h-full">
        <LoadingIndicator />
      </Container>
    );
  }

  if (profileError) {
    return (
      <Container safeArea="none" className="h-full items-center justify-center">
        <Text size="h4" className="text-gray-4 text-center">
          Error al cargar perfil
        </Text>
        <Text size="h6" className="text-gray-3 text-center mt-2">
          {profileError.message}
        </Text>
        <ButtonIcon icon="chevron-left" onPress={() => router.back()} className="mt-4" />
      </Container>
    );
  }

  if (!userProfile) {
    return (
      <Container safeArea="none" className="h-full items-center justify-center">
        <Text size="h4" className="text-gray-4 text-center">
          Usuario no encontrado
        </Text>
        <ButtonIcon icon="chevron-left" onPress={() => router.back()} className="mt-4" />
      </Container>
    );
  }

  return (
    <>
      <ConnectActionBarWrapper
        itemId={userProfileId as string}
        hideActionBar={hideActionBar === "true"}
      >
        <Container safeArea="none" className="p-0 h-full mb-8">
          <Swiper
            loop={false}
            dot={<View className="h-2 w-2 mb-8 rounded-full bg-gray-4 mx-1" />}
            activeDot={<View className="h-2 w-2 r mb-8 rounded-full bg-primary mx-1" />}
            style={[{ height: screenHeight / 2 }]}
          >
            {(userProfile.images as string[])?.map((imageUrl: string) => (
              <Image source={{ uri: imageUrl }} key={imageUrl} />
            ))}
          </Swiper>
          <ButtonIcon
            className="absolute top-6 right-4"
            icon="close"
            variant="primary"
            size="small"
            onPress={router.back}
          />
          <View
            className={classNames(
              "rounded-t-[30px] bg-background",
              "-top-10 h-full",
              "p-4 pt-6",
              "items-center"
            )}
          >
            <View className="flex-row justify-center gap-x-4">
              {/* TODO: Remover IFs */}
              {userProfile.affinity && (
                <StatusTag
                  status="primary"
                  iconName="set-center"
                  size="medium"
                  label={Math.round(userProfile.affinity || 0)}
                />
              )}
              {typeof userProfile.distance !== "undefined" && (
                <StatusTag
                  status="primary"
                  iconName="map-marker"
                  size="medium"
                  label={Math.floor(userProfile.distance || 0) + "km"}
                />
              )}
            </View>
            {/* <Text size="h7" className="text-gray-3">
              {`${t(
                'userDetails.connectedAt',
              )} ${userProfile.connectedAt.toLocaleDateString('pt-BR')}`}
            </Text> */}

            <View className="mt-4 items-start w-full">
              <UserStatus showLabel isOnline={isUserOnline} />
              <View className="flex-row items-center">
                <Text size="h2" bold>
                  {userProfile.first_name}
                  {userProfile.last_name && ` ${userProfile.last_name}`},{" "}
                  {birthdayToYearAge(new Date(userProfile.birthday || ""))}
                </Text>
                {isUserGold(userProfile) && <UserBadge className="m-2" />}
              </View>
              {userProfile.faith_description && (
                <Text size="h6" className="text-gray-5" numberOfLines={1}>
                  {userProfile.faith_description}
                </Text>
              )}
              {userProfile.bio && (
                <Text size="h6" className="text-gray-3 font-sans-italic mt-3" numberOfLines={3}>
                  {userProfile.bio}
                </Text>
              )}
              {
                <View className="flex-row justify-center flex-wrap px-1 gap-1 mt-1">
                  {!!userProfile.church && (
                    <StatusTag
                      status="primary"
                      size="small"
                      iconName="church"
                      label={t(`churches.${userProfile.church}`)}
                    />
                  )}
                  {!!userProfile.marital_status && (
                    <StatusTag
                      status="neutral"
                      size="small"
                      label={t(
                        `profiling.maritalStatus.${userProfile.gender}.${userProfile.marital_status}`
                      )}
                    />
                  )}
                  {!!userProfile.drinking_habits && (
                    <StatusTag
                      status="neutral"
                      size="small"
                      label={t(`profiling.drinkingHabits.${userProfile.drinking_habits}`)}
                    />
                  )}
                </View>
              }
            </View>
            <TagCloud
              options={
                (userProfile.interests as string[])?.map((tag: string) => ({
                  value: tag,
                  label: t(`MyInterests.${tag}`),
                })) || []
              }
              selection={appUser?.interests as string[]}
              className="mt-2"
            />
            {userProfile.interests && (userProfile.interests as string[]).length > 0 && (
              <Text size="h7" className="text-gray-3 mt-2 mb-4">
                {t("userDetails.commonInterrests")}
              </Text>
            )}
            <View className="flex-row mt-4 w-full justify-between px-4">
              <TextLink
                label="Bloquear usuário"
                className="text-gray-3"
                onPress={() => setOpenBlockModal(true)}
              />
              <TextLink
                label="Denunciar usuário"
                className="text-gray-3"
                onPress={() => setOpenReportModal(true)}
              />
            </View>
          </View>
        </Container>
      </ConnectActionBarWrapper>
      <BlockUserModal
        show={openBlockModal}
        userProfile={userProfile as any}
        onClose={() => {
          setOpenBlockModal(false);
          router.back();
        }}
        className="mx-4"
      />
      <ReportUserModal
        show={openReportModal}
        userProfile={userProfile as any}
        onClose={() => {
          setOpenReportModal(false);
          router.back();
        }}
        className="mx-4"
      />
    </>
  );
}
