import React, { useEffect, useState } from 'react';
import { View, Share } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { openURL } from 'expo-linking';
import * as Clipboard from 'expo-clipboard';
import { useTranslation } from 'react-i18next';
import { updateUser } from 'store/appUserSlice';
import { useGetReferralListQuery } from 'store/referralListApi';
import useBranchDeepLink from 'hooks/useBranchDeepLink';
import { Container, Text, ScrollContainer, Button, ButtonIcon } from 'uikit';
import {
    FAQAccordeon,
    FriendsTable,
    HeaderImage
} from 'components/Refer/partials';
import { LoadingIndicator } from 'components/LoadingIndicator';

export default function Refer() {
    const { t } = useTranslation();
    const dispatch = useDispatch();

    const appUser = useCurrentUser();

    const [affiliateUrl, setAffiliateUrl] = useState(appUser.affiliateUrl);
    const { getAffiliateUrl } = useBranchDeepLink(appUser._id);
    const { data: referralItems, isLoading } = useGetReferralListQuery(
        appUser._id
    );

    const fetchAffiliateUrl = async () => {
        try {
            const url = await getAffiliateUrl();
            if (url) {
                setAffiliateUrl(url);
                await dispatch(
                    updateUser(appUser._id, { ...appUser, affiliateUrl: url })
                );
            }
        } catch (error) {
            console.error('Error fetching affiliate URL:', error);
        }
    };

    useEffect(() => {
        if (!affiliateUrl) fetchAffiliateUrl();
    }, []);

    const copyToClipboard = async () => {
        await Clipboard.setStringAsync(affiliateUrl);
    };

    const shareUrl = () => {
        Share.share({
            message: affiliateUrl,
            title: t('referAFriend.shareText')
        });
    };

    const shareToWhatsApp = () => {
        const message = encodeURIComponent(
            `${t('referAFriend.shareText')}\n${affiliateUrl}`
        );
        openURL(`whatsapp://send?text=${message}`);
    };

    return (
        <ScrollContainer>
            {isLoading && <LoadingIndicator />}
            <Container className="p-0 pb-16">
                <HeaderImage />
                <View className="w-full gap-y-4 mt-1">
                    <Text className="text-center px-6">{t('referAFriend.linkText')}</Text>
                    <View className="pl-5 pr-3 py-1 bg-gray-1 self-center rounded-full flex-row items-center">
                        <Text className="text-center mr-2 underline">{affiliateUrl}</Text>
                        <ButtonIcon icon="content-copy" onPress={copyToClipboard} />
                    </View>
                    <Text className="text-center text-gray-3">
                        {t('referAFriend.buttonsText')}
                    </Text>
                    <View className="flex-row justify-center gap-x-3">
                        <Button
                            label={'Compartilhar'}
                            variant="primary"
                            icon={'share-variant'}
                            size="small"
                            onPress={shareUrl}
                        />
                        <Button
                            label={'WhatsApp'}
                            variant="success"
                            icon={'whatsapp'}
                            size="small"
                            onPress={shareToWhatsApp}
                        />
                    </View>
                    <FAQAccordeon />
                    {!isLoading && <FriendsTable items={referralItems} />}
                </View>
            </Container>
        </ScrollContainer>
    );
}
