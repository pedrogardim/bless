import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "expo-router";
import { Container } from "uikit";
import { Text, View } from "react-native";
import useSubscription from "hooks/useSubscription";
import { useAppUserSelector } from "hooks/useAppUser";
import { useAppStatusState } from "hooks/useAppStatus";
import { useAuth } from "../src/hooks/useAuth";

export default function Index() {
  const [isStoreReady, setIsStoreReady] = useState(false);
  const router = useRouter();
  const { appUser, isLoading } = useAppUserSelector();
  const { onboardingCompleted } = useAppStatusState();
  const { purchaseLogin } = useSubscription();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();

  const isUserComplete = !!(
    appUser &&
    appUser.first_name &&
    appUser.last_name &&
    appUser.birthday &&
    appUser.gender &&
    appUser.faith_description &&
    appUser.church &&
    appUser.images &&
    (appUser.images as string[])[0] &&
    !isNaN(appUser.filter_distance || 0)
  );

  const isBasicOnboardingComplete = !!(appUser && appUser.birthday && appUser.gender);

  // Memoizar purchaseLogin para evitar re-renderizados innecesarios
  const memoizedPurchaseLogin = useCallback(async () => {
    try {
      await purchaseLogin();
    } catch (error) {
      console.error("Error in purchaseLogin:", error);
    }
  }, [purchaseLogin]);

  useEffect(() => {
    // Verificar que tanto el store como la autenticación estén listos
    // El store está listo cuando appUser no es undefined (puede ser null si no hay usuario)
    // La autenticación está lista cuando authLoading es false
    if (appUser !== undefined && !authLoading) {
      setIsStoreReady(true);
    }
  }, [appUser, authLoading]);

  // Timeout de seguridad para evitar pantalla blanca indefinida
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isStoreReady && !isLoading && !authLoading) {
        console.warn("Auth store timeout - forcing ready state");
        setIsStoreReady(true);
      }
    }, 5000); // 5 segundos timeout

    return () => clearTimeout(timeout);
  }, [isStoreReady, isLoading, authLoading]);

  useEffect(() => {
    if (!isStoreReady) {
      console.log("⏳ Store not ready yet, waiting...");
      return;
    }

    const checkUserStatus = async () => {
      console.log("🔄 Checking user status:", {
        isAuthenticated,
        hasUser: !!user,
        hasAppUser: !!appUser,
        appUserId: appUser?.id,
        isBasicOnboardingComplete,
        onboardingCompleted,
        isLoading,
        authLoading,
      });

      try {
        if (isAuthenticated && user && appUser?.id && !isBasicOnboardingComplete) {
          console.log("✅ User authenticated but needs onboarding");
          await memoizedPurchaseLogin();
          router.replace("/profiling");
        } else if (isAuthenticated && user && appUser?.id) {
          console.log("✅ User authenticated and complete");
          await memoizedPurchaseLogin();
          router.replace("/main/discover");
        } else if (!onboardingCompleted) {
          console.log("🔄 Redirecting to onboarding");
          router.replace("/onboarding");
        } else {
          console.log("🔄 Redirecting to login");
          router.replace("/login");
        }
      } catch (error) {
        console.error("❌ Error in navigation logic:", error);
        // Fallback: ir a login si hay error
        router.replace("/login");
      }
    };

    checkUserStatus();
  }, [
    isStoreReady,
    isAuthenticated,
    appUser?.id,
    isBasicOnboardingComplete,
    onboardingCompleted,
    memoizedPurchaseLogin,
    router,
  ]);

  // No renderizar hasta que el store esté listo
  if (!isStoreReady) {
    console.log("⏳ Rendering loading state - store not ready");
    return (
      <Container>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Text style={{ fontSize: 18, color: "#333" }}>Cargando...</Text>
          <Text style={{ fontSize: 14, color: "#666", marginTop: 8 }}>
            Inicializando aplicación...
          </Text>
        </View>
      </Container>
    );
  }

  console.log("✅ Rendering main state - store ready");
  return (
    <Container>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ fontSize: 18, color: "#333" }}>Redirigiendo...</Text>
        <Text style={{ fontSize: 14, color: "#666", marginTop: 8 }}>Preparando navegación...</Text>
      </View>
    </Container>
  );
}
