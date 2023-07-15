import React, { useState } from 'react';
import { Container, ScrollContainer, EnergyCircle, Text, Button } from 'uikit';
import { useTranslation } from 'react-i18next';
import { Link } from 'expo-router';

export default function MyEnergy() {
  const { t } = useTranslation();
  const [isAvailable, setIsAvailable] = useState(false);
  return (
    <Container className="p-0">
      <ScrollContainer className="android:h-screen justify-center gap-y-8 p-4">
        <EnergyCircle value={80} className="w-1/2" />
        <Button
          disabled={!isAvailable}
          variant={isAvailable ? 'success' : 'secondary'}
          label={t('energy.recharge')}
          icon="battery-charging"
        />
        <Text size="h5" className="text-white text-center" bold>
          {t(`energy.${isAvailable ? 'avaliable' : 'unavaliable'}.title`)}
        </Text>
        <Text size="h6" className="text-gray-3 text-center mx-8">
          {t(`energy.${isAvailable ? 'avaliable' : 'unavaliable'}.text`)}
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
