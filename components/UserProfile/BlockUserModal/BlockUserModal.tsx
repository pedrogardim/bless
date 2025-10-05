import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { Modal } from "uikit";
import type { UserRecommendation } from "types/user";
import { deleteMatch } from "store/matchesSlice";
import useRelation from "modules/relation/application/useRelation";
import { useUserActions } from "../../../src/hooks/useUserActions";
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
  const { matches } = useSelector((state) => state.matches);
  const dispatch = useDispatch();
  const { onDislike } = useRelation();
  const { blockUser: blockUserSupabase, deleteMatch: deleteMatchSupabase } = useUserActions();

  const handleOnBlock = async () => {
    try {
      // Bloquear usuario en Supabase
      await blockUserSupabase(userProfile._id);

      // También usar el sistema existente
      await onDislike(userProfile._id);

      // Eliminar match si existe
      if (matchId) {
        await deleteMatchSupabase(matchId.toString());
        matches.map((match) => {
          if (match._id === matchId) {
            dispatch(deleteMatch(match));
          }
        });
      }

      onClose();
    } catch (error) {
      console.error("Error blocking user:", error);
      // Fallback: usar solo el sistema existente
      await onDislike(userProfile._id);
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
