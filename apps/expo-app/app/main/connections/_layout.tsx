import { Slot } from 'expo-router';
import { TopBar } from 'components';
import { Container } from 'uikit/structure';

export default function Layout() {
  return (
    <Container safeArea="none">
      <TopBar />
      <Slot />
    </Container>
  );
}
