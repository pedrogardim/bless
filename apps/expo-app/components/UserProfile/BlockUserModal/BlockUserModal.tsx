import React from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'uikit';
import type { UserRecommendation } from 'types/user';
import { trpc } from 'modules/common/trpc';
import useRelation from 'modules/relation/application/useRelation';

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
    const { onDislike } = useRelation();
    const utils = trpc.useUtils();
    const { mutate: deleteMatch } = trpc.match.delete.useMutation({
        onSuccess: () => {
            utils.recommendations.getForUser.invalidate();
        }
    });

    const handleOnBlock = async () => {
        // TODO - Revisar lógica para bloquear usuario
        await onDislike(userProfile._id);
        if (matchId) deleteMatch({ matchId: matchId.toString() });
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
