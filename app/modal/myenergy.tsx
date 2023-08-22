import React, { useState } from 'react';
import { Container, ScrollContainer, EnergyCircle, Text, Button } from 'uikit';
import { useTranslation } from 'react-i18next';
import { Link, useLocalSearchParams } from 'expo-router';
import useEnergy from 'hooks/useEnergy';
// import useGyroscope from 'hooks/useGyroscope';

export default function MyEnergy() {
  const { t } = useTranslation();
  const [isAvailable, setIsAvailable] = useState(true);
  const { energyLevel, updateEnergy } = useEnergy();
  const { lowEnergyBlocked } = useLocalSearchParams();

  const textType = lowEnergyBlocked
    ? 'lowEnergyBlocked'
    : isAvailable
    ? 'avaliable'
    : 'unavaliable';

  const handleButtonPress = () => {
    // TODO: verify if charge is ready
    if (isAvailable) {
      updateEnergy('recharge');
    }
  };

  return (
    <Container className="p-0">
      <ScrollContainer className="android:h-screen justify-center gap-y-8 p-4">
        <EnergyCircle value={energyLevel} className="w-1/2" />
        <Button
          disabled={!isAvailable}
          variant={isAvailable ? 'success' : 'secondary'}
          label={t('energy.recharge')}
          icon="battery-charging"
          onPress={handleButtonPress}
        />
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
