import React, { useState } from "react";
import { View } from "react-native";
import { useTranslation } from "react-i18next";
import type { UserRecommendation, VoidFunction } from "types";
import { Input, Modal, Text } from "uikit";
import checkValidation from "utils/checkValidation";
import useRelation from "modules/relation/application/useRelation";
import { useUserActions } from "../../../src/hooks/useUserActions";
import { useMatches } from "../../../src/hooks/useMatches";
import { useAppUserSelector } from "hooks/useAppUser";

interface ReportUserModalProps {
  show?: boolean;
  userProfile: UserRecommendation;
  matchId?: string;
  onClose: VoidFunction;
  className?: string;
  style?: object[];
}

const ReportUserModal: React.FC<ReportUserModalProps> = ({
  show = false,
  userProfile,
  onClose,
  matchId,
  style,
}) => {
  const { t } = useTranslation();
  const { appUser } = useAppUserSelector();
  const { removeMatch } = useMatches();
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const { onDislike } = useRelation();
  const { reportUser: reportUserSupabase, deleteMatch: deleteMatchSupabase } = useUserActions();

  const handleOnType = (message: string) => {
    setErrorMessage("");
    setMessage(message);
  };

  const handleOnReport = async () => {
    const error = checkValidation("reportMessage", message);
    if (error) {
      setErrorMessage(t(`validation.${error}`) || "");
      return;
    } else {
      setErrorMessage("");
    }

    try {
      // Reportar usuario en Supabase
      await reportUserSupabase(userProfile.id, "inappropriate_behavior", message, matchId);

      // Bloquear usuario (dislike)
      await onDislike(userProfile.id);

      // Eliminar match si existe
      if (matchId) {
        await deleteMatchSupabase(matchId);
        // Usar el hook useMatches para remover el match
        removeMatch(matchId);
      }

      onClose();
    } catch (error) {
      console.error("Error reporting user:", error);
      setErrorMessage(t("error.generic") || "Error al reportar usuario");
    }
  };

  return (
    <Modal
      show={show}
      title={t("reportModal.title")}
      variant="danger"
      ctaSecondary={{
        label: t("reportModal.cancel"),
        onPress: onClose,
      }}
      ctaPrimary={{
        label: t("reportModal.report"),
        onPress: () => handleOnReport(),
      }}
      style={style}
    >
      <View className="justify-between items-center">
        <Text className="text-center mb-4">{t("reportModal.text")}</Text>
        <Input
          placeholder={t("reportModal.inputPlaceholder")}
          type="textarea"
          value={message}
          onChange={handleOnType}
          helperText={errorMessage}
          error={!!errorMessage}
          className="mb-4"
        />
        <Text size="h6" className="text-gray-3 text-center">
          {t("reportModal.disclaimer", {
            name: userProfile.profile?.firstName,
          })}
        </Text>
      </View>
    </Modal>
  );
};

export default ReportUserModal;
