import React, { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { UserRecommendation } from 'types/user';
import { Input, Modal, Text } from 'uikit';
import checkValidation from 'utils/checkValidation';
import useRelation from 'modules/relation/application/useRelation';
import { trpc } from 'modules/common/trpc';
import { useCurrentUser } from 'modules/user/useCurrentUser';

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
    style
}) => {
    const { t } = useTranslation();
    const appUser = useCurrentUser();
    const [message, setMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const { onDislike } = useRelation();
    const utils = trpc.useUtils();

    const { mutateAsync: reportUser } = trpc.report.reportUser.useMutation({
        onSuccess: () => {
            utils.recommendations.getForUser.invalidate();
        }
    });

    const { mutate: deleteMatch } = trpc.match.delete.useMutation({
        onSuccess: () => {
            utils.recommendations.getForUser.invalidate();
        }
    });

    const handleOnType = (message: string) => {
        setErrorMessage('');
        setMessage(message);
    };

    const handleOnReport = async () => {
        const error = checkValidation('reportMessage', message);
        if (error) {
            setErrorMessage(t(`validation.${error}`) || '');
            return;
        } else {
            setErrorMessage('');
        }
        await reportUser({
            targetId: userProfile._id,
            reporterId: appUser._id,
            message,
            matchId
        });

        // TODO - Revisar lógica para bloquear usuario
        await onDislike(userProfile._id);
        await utils.recommendations.getForUser.invalidate();

        if (matchId) deleteMatch({ matchId: matchId.toString() });

        onClose();
    };

    return (
        <Modal
            show={show}
            title={t('reportModal.title')}
            variant="danger"
            ctaSecondary={{
                label: t('reportModal.cancel'),
                onPress: onClose
            }}
            ctaPrimary={{
                label: t('reportModal.report'),
                onPress: () => handleOnReport()
            }}
            style={style}
        >
            <View className="justify-between items-center">
                <Text className="text-center mb-4">{t('reportModal.text')}</Text>
                <Input
                    placeholder={t('reportModal.inputPlaceholder')}
                    type="textarea"
                    value={message}
                    onChange={handleOnType}
                    helperText={errorMessage}
                    error={!!errorMessage}
                    className="mb-4"
                />
                <Text size="h6" className="text-gray-3 text-center">
                    {t('reportModal.disclaimer', {
                        name: userProfile.profile?.firstName
                    })}
                </Text>
            </View>
        </Modal>
    );
};

export default ReportUserModal;
