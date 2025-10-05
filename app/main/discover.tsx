import { View } from "react-native";
import { useRouter } from "expo-router";
import { NoResults, LoadingIndicator } from "components";

import { ButtonIcon } from "uikit";
import CardDeck from "modules/recommendation/components/CardDeck";
import { useRecommendations } from "modules/recommendation/application/useRecommendations";

export default function Discover() {
  const router = useRouter();

  const { recommendations = [], isLoading } = useRecommendations();

  return (
    <View className="flex-1">
      <ButtonIcon
        icon="tune"
        size="medium"
        variant="primary"
        className="absolute right-4 top-4 z-50 shadow-lg"
        onPress={() => router.push("/modal/filters")}
      />
      {isLoading && <LoadingIndicator showBackground={false} />}
      {!isLoading && recommendations?.length > 0 && <CardDeck />}
      {!isLoading && !recommendations?.length && <NoResults variant="discover" />}
    </View>
  );
}
