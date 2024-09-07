import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { NoResults, LoadingIndicator } from 'components';

import { ButtonIcon } from 'uikit';
import { CardDeck } from 'modules/recommendation/components/CardDeck';
import { trpc } from 'modules/common/trpc';

export default function Discover() {
  const router = useRouter();

  const recommendationsQuery = trpc.recommendations.getForUser.useQuery();

  const { data: recommendations = [], isFetching } = recommendationsQuery;

  return (
    <View className="flex-1">
      <ButtonIcon
        icon="tune"
        size="medium"
        variant="primary"
        className="absolute right-4 top-4 z-50 shadow-lg"
        onPress={() => router.push('/modal/filters')}
      />
      {isFetching && <LoadingIndicator showBackground={false} />}
      {!isFetching && recommendations?.length > 0 && (
        <CardDeck recommendationsQuery={recommendationsQuery} />
      )}
      {!isFetching && !recommendations?.length && (
        <NoResults variant="discover" />
      )}
    </View>
  );
}
