import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Container, Input, Text } from 'uikit';
import { trpc } from 'modules/common/trpc';

const EmailOTPScreen = () => {
    const router = useRouter();
    const { t } = useTranslation();
    const [email, setEmail] = useState('');

    const { mutateAsync: sendEmailOTP, error } = trpc.auth.sendEmailOTP.useMutation({
        onSuccess: () => {
            router.push({
                pathname: '/auth/email-otp-code',
                params: { email },
            });
        },
    });

    const onSubmit = async () => {
        await sendEmailOTP(email);
    };

    return (
        <Container className="justify-between items-center" avoidKeyboard>
            <View>
                <Text size="h2" bold className="mt-8 mb-2">
                    {t(`auth.email-otp.title`)}
                </Text>
                <Text size="h6" className="text-gray-3 mb-6">
                    {t(`auth.email-otp.description`)}
                </Text>
                <Input
                    className="mb-4"
                    label={t(`auth.email-otp.labelEmail`)}
                    placeholder={t(`auth.email-otp.placeholderEmail`)}
                    onChange={text => setEmail(text)}
                    value={email}
                    keyboardType="email-address"
                    inputMode="email"
                />
                {error && <Text size="h6" className="text-danger">{t('auth.email-otp.errorEmail')}</Text>}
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

export default EmailOTPScreen;
