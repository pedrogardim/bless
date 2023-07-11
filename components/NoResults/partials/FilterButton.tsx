import React, { FC } from 'react';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button } from 'uikit';

export interface FilterButtonProps {
  style?: object[];
}

const FilterButton: FC<FilterButtonProps> = ({ style }) => {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <Button
      // TODO: voltar para a URL comentada apos testes
      // onPress={() => router.push('/modal/filters')}
      onPress={() => router.push('/modal/match')}
      label={t('noResults.discover.CTA')}
      icon="tune"
      style={style}
    />
  );
};

export default FilterButton;
