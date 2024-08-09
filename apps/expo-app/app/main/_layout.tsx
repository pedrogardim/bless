import React from 'react';
import { Tabs, usePathname } from 'expo-router';
import { View } from 'react-native';
import classNames from 'classnames';
import { Container } from 'uikit';
import { BottomBar } from 'components';
import useAppInit from 'hooks/useAppInit';

export default function Layout() {
  const tabsProps = {
    screenOptions: { header: () => null },
    sceneContainerStyle: { backgroundColor: 'transparent' },
    tabBar: () => null
  };

  const pathname = usePathname();
  const shouldPad = pathname.includes('main') && !pathname.includes('discover');
  //update location and push tokens each time user enters /main
  useAppInit();

  //now using Tabs insted of Slot to prevent unmont of discover screen
  return (
    <Container className="justify-between p-0">
      <View className={classNames('flex-1', shouldPad && 'px-3 pt-2')}>
        <Tabs {...tabsProps}>
          <Tabs.Screen name="discover" options={{ unmountOnBlur: false }} />
        </Tabs>
      </View>
      <BottomBar />
    </Container>
  );
}
