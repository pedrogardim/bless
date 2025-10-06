import React from "react";
import { useTranslation } from "react-i18next";
import { Modal } from "uikit";
import type { UserRecommendation, VoidFunction } from "types";
import useRelation from "modules/relation/application/useRelation";
import { useUserActions } from "../../../src/hooks/useUserActions";
import { useMatches } from "../../../src/hooks/useMatches";
import { useAppUserSelector } from "hooks/useAppUser";

interface BlockUserModalProps {
  show?: boolean;
  userProfile: UserRecommendation;
  matchId?: number;
  onClose: VoidFunction;
  className?: string;
  style?: object[];
}

const BlockUserModal: React.FC<BlockUserModalProps> = ({
  show = false,
  userProfile,
  matchId,
  onClose,
  style,
}) => {
  const { t } = useTranslation();
  const { appUser } = useAppUserSelector();
  const { removeMatch } = useMatches();
  const { onDislike } = useRelation();
  const { blockUser: blockUserSupabase, deleteMatch: deleteMatchSupabase } = useUserActions();

  const handleOnBlock = async () => {
    try {
      // Bloquear usuario en Supabase
      await blockUserSupabase(userProfile.id);

      // También usar el sistema existente
      await onDislike(userProfile.id);

      // Eliminar match si existe
      if (matchId) {
        await deleteMatchSupabase(matchId.toString());
        // Usar el hook useMatches para remover el match
        removeMatch(matchId.toString());
      }

      onClose();
    } catch (error) {
      console.error("Error blocking user:", error);
      // Fallback: usar solo el sistema existente
      await onDislike(userProfile.id);
      onClose();
    }
  };

  return (
    <Modal
      show={show}
      title={t("blockModal.title")}
      text={t("blockModal.text", { name: userProfile.profile?.firstName })}
      variant="danger"
      ctaSecondary={{
        label: t("blockModal.cancel"),
        onPress: onClose,
      }}
      ctaPrimary={{
        label: t("blockModal.block"),
        onPress: () => handleOnBlock(),
      }}
      style={style}
    />
  );
};

export default BlockUserModal;
