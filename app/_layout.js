import "react-native-url-polyfill/auto";
import React, { useEffect } from "react";
import { Platform, StatusBar } from "react-native";
import { SplashScreen, Stack, useRouter, usePathname, useSearchParams } from "expo-router";
import Constants from "expo-constants";
import { logEvent } from "utils/analyticsUtils";
import { StoreProvider } from "../src/store/store";
import { ActionSheetProvider } from "@expo/react-native-action-sheet";
import { ButtonIcon } from "uikit";
import { theme } from "../tailwind.config";
import { SupabaseConfigWarning } from "../src/components/SupabaseConfigWarning";
import { isSupabaseConfigured } from "../src/lib/supabase";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useAuth } from "../src/hooks/useAuth";

import "../src/translations";

import {
  useFonts,
  Nunito_400Regular,
  Nunito_400Regular_Italic,
  Nunito_700Bold,
} from "@expo-google-fonts/nunito";
import { SocketProvider } from "context/socket";
import { PortalProvider } from "context/portal";

SplashScreen.preventAutoHideAsync();

// Crear QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutos
      gcTime: 10 * 60 * 1000, // 10 minutos
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    },
  },
});

// Componente interno para inicializar auth
function AuthInitializer({ children }) {
  useAuth(); // Esto inicializa la sesión automáticamente
  return children;
}

export default function Layout() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const { background, gray } = theme.extend.colors;

  const [fontsLoaded, fontError] = useFonts({
    Nunito_700Bold,
    Nunito_400Regular,
    Nunito_400Regular_Italic,
  });

  useEffect(() => {
    logEvent("navigation", {
      pathname,
      params,
    });
  }, [pathname, params]);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  // Mostrar warning si Supabase no está configurado
  if (!isSupabaseConfigured()) {
    return <SupabaseConfigWarning />;
  }

  //   if (Constants.expoConfig?.extra?.storybookEnabled === "true") {
  //     const StorybookUI = require("../.storybook").default;
  //     return <StorybookUI />;
  //   }

  const renderBackButton = (props) => {
    return <ButtonIcon icon="chevron-left" onPress={() => router.back()} />;
  };

  const renderCloseButton = (props) => {
    if (Platform.OS === "ios") {
      return <ButtonIcon icon="close" onPress={() => router.back()} />;
    }
  };

  const stackOptions = {
    title: null,
    headerBackTitleVisible: false,
    headerTintColor: gray[4],
    headerTransparent: true,
    headerShown: false,
  };

  const screenOptions = {
    headerLeft: renderBackButton,
    headerShown: true,
    headerStyle: {
      backgroundColor: background,
      elevation: 0,
    },
    headerTransparent: false,
    headerShadowVisible: false,
    headerTitleStyle: { fontFamily: "Nunito_700Bold", fontSize: 24 },
  };

  const modalOptions = {
    headerLeft: null,
    headerRight: renderCloseButton,
    presentation: "modal",
    headerShown: true,
    headerTitleStyle: { fontFamily: "Nunito_700Bold", fontSize: 24 },
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ActionSheetProvider>
        <PortalProvider>
          <StoreProvider>
            <AuthInitializer>
              <SocketProvider>
                <StatusBar />
                <Stack screenOptions={stackOptions}>
                  <Stack.Screen name="index" options={{ headerShown: false }} />
                  <Stack.Screen name="login" options={{ headerShown: false }} />
                  <Stack.Screen name="onboarding" options={{ headerShown: false }} />
                  <Stack.Screen name="oauthredirect" options={{ headerShown: false }} />
                  <Stack.Screen name="main" options={{ headerShown: false }} />
                  <Stack.Screen name="chat" options={{ headerShown: false }} />
                  <Stack.Screen name="profiling" options={{ headerShown: false }} />
                  <Stack.Screen name="settings/edit" options={screenOptions} />
                  <Stack.Screen name="settings/interests" options={screenOptions} />
                  <Stack.Screen name="settings/myphotos" options={screenOptions} />
                  <Stack.Screen name="settings/preferences" options={screenOptions} />
                  <Stack.Screen name="modal/filters" options={modalOptions} />
                  <Stack.Screen name="modal/refer" options={modalOptions} />
                  <Stack.Screen name="modal/paywall" options={modalOptions} />
                  <Stack.Screen name="modal/myenergy" options={modalOptions} />
                  <Stack.Screen name="modal/userprofile" options={{ presentation: "modal" }} />
                  <Stack.Screen name="modal/match" options={{ presentation: "modal" }} />
                </Stack>
              </SocketProvider>
            </AuthInitializer>
          </StoreProvider>
        </PortalProvider>
      </ActionSheetProvider>
    </QueryClientProvider>
  );
}
