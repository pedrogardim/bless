import React from "react";
import { Tabs } from "expo-router";
import { Container } from "uikit";
import { BottomBar } from "components";
import useAppInit from "hooks/useAppInit";

export default function Layout() {
  const tabsProps = {
    screenOptions: { header: () => null },
    sceneContainerStyle: { backgroundColor: "transparent" },
    tabBar: () => null,
  };

  //update location and push tokens each time user enters /main
  useAppInit();

  //now using Tabs insted of Slot to prevent unmont of discover screen
  return (
    <Container className="justify-between p-0">
      <Tabs {...tabsProps}>
        <Tabs.Screen name="discover" options={{ unmountOnBlur: false }} />
        <Tabs.Screen name="profile" options={{ unmountOnBlur: false }} />
        <Tabs.Screen name="chatList" options={{ unmountOnBlur: false }} />
        <Tabs.Screen name="connections" options={{ unmountOnBlur: false }} />
      </Tabs>
      <BottomBar />
    </Container>
  );
}
