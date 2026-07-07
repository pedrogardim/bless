import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { updateUser } from 'store/appUserSlice';

import {
    Button,
    ButtonBar,
    Container,
    ScrollContainer,
    Slider,
    Text
} from 'uikit';

import { trpc } from 'modules/common/trpc';
import { useCurrentUser } from 'modules/user/useCurrentUser';

export default function Filter() {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const router = useRouter();
    const appUser = useCurrentUser();
    const [userFilter, setUserFilter] = useState(appUser.filter);
    const { relationship, children, ageRange, distance, sortMode } = userFilter;
    const utils = trpc.useUtils();

    const relationValue = relationship || 'any';
    const childrenValue = children || 'any';

    const onChange = (key: string, value: any) => {
        setUserFilter(prev => ({ ...prev, [key]: value }));
    };

    const orderOptions = [
        {
            value: 'affinity',
            label: t('topTabsDiscovery.affinity'),
            icon: 'set-center' as const
        },
        {
            value: 'distance',
            label: t('topTabsDiscovery.distance'),
            icon: 'map-marker' as const
        }
    ];

    const relationOptions = [
        { label: t('filters.friendship'), value: 'friendship' },
        { label: t('filters.dating'), value: 'dating' },
        { label: t('filters.wedding'), value: 'wedding' },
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
                filter: userFilter,
                recommendations: []
            })
        );

        await utils.recommendations.getForUser.invalidate();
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
                        options={orderOptions}
                        label={t('filters.orderBy')}
                        value={sortMode} // TODO
                        onChange={v => onChange('sortMode', v)}
                    />
                    <Slider
                        label={t('filters.age')}
                        labelFormat={age =>
                            `${(age as number[])[0]} - ${(age as number[])[1]} ${t(
                                'filters.years'
                            )}`
                        }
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
                        value={distance}
                    />
                    <ButtonBar
                        options={relationOptions}
                        label={t('filters.ilookfor')}
                        value={relationValue}
                        onChange={v => onChange('relationship', v)}
                    />
                    <View>
                        <ButtonBar
                            label={t('filters.iprefer')}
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
