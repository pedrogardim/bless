import React from 'react';
import { View } from 'react-native';
import { useSelector } from 'react-redux';
import { useRouter, usePathname } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Text } from 'uikit';
import { useCurrentUser } from 'modules/user/useCurrentUser';

interface BannerReferAFriendProps {
    style?: object[];
    className?: string;
}

const BannerReferAFriend: React.FC<BannerReferAFriendProps> = ({ style }) => {
    const router = useRouter();
    const pathName = usePathname();
    const { t } = useTranslation();
    const appUser = useCurrentUser();

    return (
        <View
            className="rounded-xl bg-gray-0 gap-y-1 pt-2 pb-3 px-3 w-full items-center"
            style={style}
        >
            <Text size="h5" bold>
                {t('referAFriend.bannerRefer.title')}
            </Text>
            <Text size="h6">
                {t(
                    `referAFriend.bannerRefer.${appUser.plan === 'gold' ? 'goldText' : 'text'
                    }`
                )}
            </Text>
            <Button
                variant="success"
                size="small"
                label={t('referAFriend.bannerRefer.CTA')}
                icon="wallet-giftcard"
                onPress={() => router.push('/modal/refer')}
            />
        </View>
    );
};

export default BannerReferAFriend;
