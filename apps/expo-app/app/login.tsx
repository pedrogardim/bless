import React, { useState } from 'react';
import { View, Platform, } from 'react-native';
import { useRouter } from 'expo-router';
import Constants from 'expo-constants';
import { openURL } from 'expo-linking';
import { useTranslation } from 'react-i18next';
import { LoadingIndicator } from 'components';
import { Button, Container, Logo, TextLink } from 'uikit';
import { logEvent } from 'utils/analyticsUtils';

const LoginScreen = () => {
    const router = useRouter();

    const { t } = useTranslation();
    const [isLoading, setIsLoading] = useState(false);
    const { termsUrl, privacyUrl } = Constants.expoConfig?.extra || {};

    const onLoginHandler = (method: string) => {
        if (method === 'email') {
            router.push('/auth/email-otp');
            return;
        }

        router.replace('/');
        logEvent('login', { method });
    };

    if (isLoading) return <LoadingIndicator showBackground={false} />;

    return (
        <Container className="justify-between items-center">
            <View className="h-[10%]" />
            <View className="flex items-center w-full">
                <Logo
                    color="primary"
                    label={true}
                    width={73}
                    height={101}
                    className="mb-16"
                />
                <Button
                    variant="primary"
                    block
                    label={t('LoginScreen.emailButton')}
                    onPress={() => onLoginHandler('email')}
                    className="mb-4"
                />
            </View>
            <View className="flex flex-row justify-between mb-6 w-full">
                <TextLink
                    onPress={() => openURL(termsUrl)}
                    label={t('legal.termsAndConditions')}
                    className=" text-gray-3"
                />
                <TextLink
                    onPress={() => openURL(privacyUrl)}
                    align="center"
                    label={t('legal.privacy')}
                    className="text-gray-3"
                />
            </View>
        </Container>
    );
};

export default LoginScreen;
