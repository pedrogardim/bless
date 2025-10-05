import React from "react";
import Constants from "expo-constants";
import { useAuth } from "hooks/useAuth";
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";
import useBranchDeepLink from "hooks/useBranchDeepLink";
import { useTranslation } from "react-i18next";
import { Button } from "uikit";
import { makeRedirectUri } from "expo-auth-session";
import { Platform } from "react-native";

WebBrowser.maybeCompleteAuthSession();

WebBrowser.maybeCompleteAuthSession();

const LoginGoogleButton = ({ setIsLoading, onLogin, variant = "primary" }) => {
  const { t } = useTranslation();
  const { getReferrerId } = useBranchDeepLink();
  const { loginWithGoogle, isLoading } = useAuth();

  const { androidClientId, iosClientId } = Constants.expoConfig.extra.googleCredentials;

  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId,
    iosClientId,
    redirectUri: makeRedirectUri({
      scheme: "io.lightstand.bless",
    }),
    usePKCE: true, // Habilitar PKCE explícitamente
    scopes: ["openid", "profile", "email"],
  });

  const handleLogin = async () => {
    try {
      setIsLoading(true);

      // Verificar que las credenciales estén configuradas
      if (!androidClientId || !iosClientId) {
        console.error("Google OAuth credentials not configured");
        alert(
          "Google OAuth no está configurado. Por favor, configura las variables de entorno GOOGLE_ANDROID_CLIENT_ID y GOOGLE_IOS_CLIENT_ID."
        );
        return;
      }

      const referrerId = await getReferrerId();

      console.log("Google credentials:", { androidClientId, iosClientId });
      console.log("Google request ready:", !!request);

      // Ejecutar el prompt de Google
      const result = await promptAsync();

      console.log("Google auth result:", result);

      if (result.type === "success") {
        console.log("Google auth success, access token:", !!result.authentication?.accessToken);
        // Pasar el resultado al store
        await loginWithGoogle(result, referrerId);
        onLogin("Google");
      } else {
        console.error("Google authentication cancelled or failed:", result.type);
      }
    } catch (error) {
      console.error("Error during Google authentication:", error);
      alert("Error durante la autenticación con Google: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      variant={variant}
      block
      label={t("LoginScreen.googleButton")}
      disabled={!request || isLoading}
      onPress={handleLogin}
      className="mb-4"
      loading={isLoading}
    />
  );
};

export default LoginGoogleButton;
