import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import useEnergy from 'hooks/useEnergy';
import { updateUser } from 'store/appUserSlice';
import { fetchRecommendations } from 'store/recommendationsSlice';

import {
  Button,
  ButtonBar,
  Container,
  ScrollContainer,
  Slider,
  Text
} from 'uikit';

export default function Filter() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();
  const { updateEnergy } = useEnergy();
  const { appUser } = useSelector(state => state.appUser);
  const [userFilter, setUserFilter] = useState(appUser.filter);
  const { showGender, relationship, smoking, children, ageRange, distance } =
    userFilter;

  const relationValue = relationship || 'any';
  const smokingValue = smoking || 'any';
  const childrenValue = children || 'any';
  const showGenderValue =
    showGender || (appUser.profile.gender === 'male' ? 'women' : 'men');

  const onChange = (key: string, value: any) => {
    setUserFilter(prev => ({ ...prev, [key]: value }));
  };

  const genderOptions = [
    { label: t('filters.women'), value: 'female' },
    { label: t('filters.men'), value: 'male' },
    { label: t('filters.both'), value: 'any' }
  ];

  const relationOptions = [
    { label: t('filters.friendship'), value: 'friendship' },
    { label: t('filters.dating'), value: 'dating' },
    { label: t('filters.wedding'), value: 'wedding' },
    { label: t('filters.any'), value: 'any' }
  ];

  const smokingOptions = [
    { label: t('filters.not_smoking'), value: 'not_smoking' },
    { label: t('filters.smoking'), value: 'smoking' },
    { label: t('filters.any'), value: 'any' }
  ];

  const childrenOptions = [
    { label: t('filters.no_children'), value: 'no_children' },
    { label: t('filters.children'), value: 'children' },
    { label: t('filters.any'), value: 'any' }
  ];

  const onSave = async () => {
    await dispatch(
      updateUser(appUser._id, {
        ...appUser,
        filter: userFilter
      })
    );
    const energyLeft = updateEnergy('reloadRecomendations');
    if (energyLeft < 0) return;
    dispatch(fetchRecommendations());
    router.back();
  };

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
            value={showGenderValue}
            onChange={v => onChange('showGender', v)}
          />
          <Slider
            label={t('filters.age')}
            labelFormat={a => `${a[0]} - ${a[1]} ${t('filters.years')}`}
            value={ageRange}
            min={18}
            max={100}
            step={1}
            onChange={v => onChange('ageRange', v)}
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
            onChange={v => onChange('distance', v)}
            // TODO: To be removed
            // value={distance}
            value={99999}
            disabled={true}
          />

          <ButtonBar
            options={relationOptions}
            label={t('filters.ilookfor')}
            value={relationValue}
            onChange={v => onChange('relationship', v)}
          />
          <View>
            <ButtonBar
              options={smokingOptions}
              label={t('filters.iprefer')}
              value={smokingValue}
              onChange={v => onChange('smoking', v)}
            />
            <ButtonBar
              options={childrenOptions}
              value={childrenValue}
              onChange={v => onChange('children', v)}
            />
          </View>
        </View>
        <Button label={t('ui.save')} block className="mt-10" onPress={onSave} />
      </Container>
    </ScrollContainer>
  );
}
