import React from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Modal } from 'uikit';
import type { UserRecommendation } from 'types/user';
import { deleteMatch } from 'store/matchesSlice';
import { trpc } from 'modules/common/trpc';
import useRelation from 'modules/relation/application/useRelation';
import { useCurrentUser } from 'modules/user/useCurrentUser';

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
    style
}) => {
    const { t } = useTranslation();
    const appUser = useCurrentUser();
    const { matches } = useSelector(state => state.matches);
    const dispatch = useDispatch();
    const { onDislike } = useRelation();
    const utils = trpc.useUtils();

    const handleOnBlock = async () => {
        // TODO - Revisar lógica para bloquear usuario
        await onDislike(userProfile._id);
        await utils.recommendations.getForUser.invalidate();

        matches.map(match => {
            if (match._id === matchId) {
                dispatch(deleteMatch(match));
            }
        });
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
