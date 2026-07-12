import React, { useState } from 'react';
import { Alert, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Container, OTPInput, Text } from 'uikit';
import { trpc } from 'modules/common/trpc';

const EmailOTPCodeScreen = () => {
    const router = useRouter();
    const { t } = useTranslation();
    const { email } = useLocalSearchParams();

    const [otp, setOtp] = useState('');

    const { mutateAsync: authWithEmailOTP, error } = trpc.auth.authWithEmailOTP.useMutation({
        onSuccess: () => router.replace('/'),
    });

    const onSubmit = async () => {
        await authWithEmailOTP({ email: email as string, otp });
    };

    return (
        <Container className="justify-between items-center" avoidKeyboard>
            <View className="w-full">
                <Text size="h2" bold className="mt-8 mb-8">
                    {t(`auth.email-otp.title`)}
                </Text>
                <OTPInput
                    className="mb-4"
                    label="Code"
                    value={otp}
                    onChange={setOtp}
                />
                {error && <Text size="h6" className="text-danger">{t('auth.email-otp.error')}</Text>}
            </View>
            <Button
                onPress={onSubmit}
                block
                label={t('profiling.next')}
                icon="chevron-right"
            />
        </Container>
    );
};

export default EmailOTPCodeScreen;
