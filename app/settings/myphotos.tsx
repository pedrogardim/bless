import { useTranslation } from 'react-i18next';
import { Container, PhotoSelector, Text } from 'uikit';
import { Stack } from 'expo-router';

const MOCK_IMAGES = [
  'https://source.unsplash.com/featured/?young-woman',
  'https://source.unsplash.com/featured/?young-woman-1',
  'https://source.unsplash.com/featured/?young-woman-2',
  'https://source.unsplash.com/featured/?young-woman-3',
];

export default function MyPhotos() {
  const { t } = useTranslation();

  return (
    <Container safeArea="none">
      <Stack.Screen options={{ title: t('profile.images.title') }} />
      <PhotoSelector images={MOCK_IMAGES} />
      <Text className="text-gray-3 text-center mt-3">
        {t('profile.images.tip')}
      </Text>
    </Container>
  );
}
