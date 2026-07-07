import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Container, ScrollContainer, EnergyCircle, Text, Button } from 'uikit';
import useEnergy from 'hooks/useEnergy';
import { isUserGold } from 'utils/planUtils';
import { useCurrentUser } from 'modules/user/useCurrentUser';

export default function MyEnergy() {
    const { t } = useTranslation();
    const router = useRouter();
    const appUser = useCurrentUser();
    const { energyLevel, recharge, canBeClaimed } = useEnergy({
        claimCheckInterval: true
    });
    const [hasJustClaimed, setHasJustClaimed] = useState(false);
    const { lowEnergyBlocked } = useLocalSearchParams();

    const handleRechargePress = () => {
        setHasJustClaimed(true);
        recharge();
    };

    const textType = hasJustClaimed
        ? 'justClaimed'
        : lowEnergyBlocked
            ? 'lowEnergyBlocked'
            : canBeClaimed
                ? 'avaliable'
                : 'unavaliable';

    return (
        <Container className="p-0">
            <ScrollContainer className="android:h-screen justify-center gap-y-8 p-4">
                <EnergyCircle value={energyLevel} className="w-1/2" />
                <Button
                    disabled={!canBeClaimed}
                    variant={canBeClaimed ? 'success' : 'secondary'}
                    label={t('energy.recharge')}
                    icon="battery-charging"
                    onPress={handleRechargePress}
                />
                <Text size="h5" className="text-center" bold>
                    {t(`energy.${textType}.title`)}
                </Text>
                <Text size="h6" className="text-center mx-8">
                    {t(`energy.${textType}.text`)}
                </Text>
                {!isUserGold(appUser) && (
                    <Button
                        block
                        label={t('energy.unlimitedRecharges')}
                        icon="chevron-right"
                        onPress={() =>
                            router.push({
                                pathname: '/modal/paywall',
                                params: {
                                    title: t('energy.rechargeFreeModal.title'),
                                    text: t('energy.rechargeFreeModal.text')
                                }
                            })
                        }
                    />
                )}
            </ScrollContainer>
        </Container>
    );
}
