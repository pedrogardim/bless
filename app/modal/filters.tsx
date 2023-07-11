import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import {
  Button,
  ButtonBar,
  Container,
  ScrollContainer,
  Slider,
  Text,
} from 'uikit';

export default function Filter() {
  const { t } = useTranslation();
  const [gender, setGender] = useState('men');
  const [relation, setRelation] = useState('any');
  const [smoking, setSmoking] = useState('any');
  const [children, setChildren] = useState('any');
  const [age, setAge] = useState<number[]>([25, 35]);
  const [distance, setDistance] = useState<number>(99999);

  const genderOptions = [
    { label: t('filters.women'), value: 'women' },
    { label: t('filters.men'), value: 'men' },
    { label: t('filters.both'), value: 'both' },
  ];

  const relationOptions = [
    { label: t('filters.friendship'), value: 'friendship' },
    { label: t('filters.dating'), value: 'dating' },
    { label: t('filters.wedding'), value: 'wedding' },
    { label: t('filters.any'), value: 'any' },
  ];

  const smokingOptions = [
    { label: t('filters.not_smoking'), value: 'not_smoking' },
    { label: t('filters.smoking'), value: 'smoking' },
    { label: t('filters.any'), value: 'any' },
  ];

  const childrenOptions = [
    { label: t('filters.no_children'), value: 'no_children' },
    { label: t('filters.children'), value: 'children' },
    { label: t('filters.any'), value: 'any' },
  ];

  return (
    <ScrollContainer>
      <Container safeArea="android">
        <View className="gap-y-6">
          <Text size="h3" bold className="self-center">
            Filtros
          </Text>
          <ButtonBar
            options={genderOptions}
            label={t('filters.show')}
            value={gender}
            onChange={value => {
              setGender(value);
            }}
          />
          <Slider
            label={t('filters.age')}
            labelFormat={a => `${a[0]} - ${a[1]} ${t('filters.years')}`}
            value={age}
            min={18}
            max={100}
            step={1}
            onChange={setAge}
          />
          <Slider
            label={t('filters.distance')}
            labelFormat={d =>
              d === 99999 ? t('filters.unlimited') : `${d} ${t('filters.km')}`
            }
            valuesMap={[10, 25, 50, 100, 200, 500, 99999]}
            min={0}
            max={6}
            step={1}
            value={distance}
            onChange={setDistance}
          />

          <ButtonBar
            options={relationOptions}
            label={t('filters.ilookfor')}
            value={relation}
            onChange={value => {
              setRelation(value);
            }}
          />
          <View>
            <ButtonBar
              options={smokingOptions}
              label={t('filters.iprefer')}
              value={smoking}
              onChange={value => {
                setSmoking(value);
              }}
            />
            <ButtonBar
              options={childrenOptions}
              value={children}
              onChange={value => {
                setChildren(value);
              }}
            />
          </View>
        </View>
        <Button label={t('ui.save')} block className="mt-10" />
      </Container>
    </ScrollContainer>
  );
}
