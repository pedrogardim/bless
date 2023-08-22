import React from 'react';
import { useDispatch } from 'react-redux';
import { Link, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Container, ScrollContainer, EnergyCircle, Text, Button } from 'uikit';

import { setAppStatusVar } from 'store/appStatusSlice';
import useEnergy from 'hooks/useEnergy';
// import useGyroscope from 'hooks/useGyroscope';

export default function MyEnergy() {
  const { t } = useTranslation();
  const { energyLevel, recharge, canBeClaimed } = useEnergy({
    claimCheckInterval: true
  });
  const { lowEnergyBlocked } = useLocalSearchParams();

  const textType = lowEnergyBlocked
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
          onPress={recharge}
        />
        {/* <Button
          variant={'success'}
          label={'Reset'}
          onPress={() =>
            dispatch(setAppStatusVar({ key: 'lastClaimed', value: 0 }))
          }
        /> */}
        <Text size="h5" className="text-white text-center" bold>
          {t(`energy.${textType}.title`)}
        </Text>
        <Text size="h6" className="text-gray-3 text-center mx-8">
          {t(`energy.${textType}.text`)}
        </Text>
        <Link href="/modal/paywall" asChild>
          <Button
            block
            label={t('energy.unlimitedRecharges')}
            icon="chevron-right"
          />
        </Link>
      </ScrollContainer>
    </Container>
  );
}
