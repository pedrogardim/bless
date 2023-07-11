import React from 'react';
import { Slot } from 'expo-router';
import { Container } from 'uikit';
import { BottomBar } from 'components';

export default function Layout() {
  return (
    <Container className="justify-between">
      <Slot />
      <BottomBar />
    </Container>
  );
}
