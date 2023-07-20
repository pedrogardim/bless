import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Modal } from 'uikit';
import type { UserRecommendation } from 'types/user';
import { getCards, removeCard, saveRelation } from 'store/cardsSlice';
import { deleteMatch } from 'store/matchesSlice';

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
  onClose,
  style
}) => {
  const { t } = useTranslation();
  const { appUser } = useSelector(state => state.appUser);
  const { matches } = useSelector(state => state.matches);
  const dispatch = useDispatch();

  const handleOnBlock = () => {
    // TODO - Revisar lógica para bloquear usuario
    dispatch(saveRelation(appUser._id, userProfile._id, 'block'));
    matches.map(match => {
      if (match._id === matchId) {
        dispatch(deleteMatch(match));
      }
    });
    dispatch(removeCard(userProfile._id));
    onClose();
  };

  return (
    <Modal
      show={show}
      title={t('blockModal.title')}
      text={t('blockModal.text', { name: userProfile.profile?.firstName })}
      variant="danger"
      ctaSecondary={{
        label: t('blockModal.cancel'),
        onPress: onClose
      }}
      ctaPrimary={{
        label: t('blockModal.block'),
        onPress: () => handleOnBlock()
      }}
      style={style}
    />
  );
};

export default BlockUserModal;
