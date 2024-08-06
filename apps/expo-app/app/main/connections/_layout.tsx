import React from 'react';
import { Slot } from 'expo-router';
import { TopBar } from 'components';

export default function Layout() {
  return (
    <>
      <TopBar />
      <Slot />
    </>
  );
}
