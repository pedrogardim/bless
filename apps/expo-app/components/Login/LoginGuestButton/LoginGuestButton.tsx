import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from 'uikit';
import { useLoginSignup } from 'modules/auth/useLoginSignup';
import { mockUser } from '@bless/types/user/mock';

interface LoginGuessButtonProps {
    setIsLoading: (isLoading: boolean) => void;
    onLogin: (loginMethod: string) => void;
    variant: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
}

const LoginGuestButton = ({ setIsLoading, onLogin, variant = 'primary' }: LoginGuessButtonProps) => {
    const { t } = useTranslation();
    const loginSignup = useLoginSignup();

    const onLoginHandler = async () => {
        setIsLoading(true);

        try {
            await loginSignup('email', { email: mockUser.email });
            setIsLoading(false);
            onLogin('Guess');
            return;
        } catch (error) {
            setIsLoading(false);
            console.log(error);
        }
    };

    return (
        <Button
            variant={variant}
            block
            label={t('LoginScreen.guestButton')}
            onPress={onLoginHandler}
            className="mb-4"
        />
    );
};

export default LoginGuestButton;
