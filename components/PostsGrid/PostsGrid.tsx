import { View, StyleSheet, Dimensions } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Image, Text } from 'uikit';
import { TouchableOpacity } from 'react-native-gesture-handler';

const GAP_SIZE = 8;
const IMAGE_SIZE =
  (Dimensions.get('window').width - 32 - 2.0001 * GAP_SIZE) / 3;
const MAX_POSTS = 12;

interface PostsGridProps {
  userId: string;
}

const PostsGrid: React.FC<PostsGridProps> = ({ userId }) => {
  const { t } = useTranslation();

  //TODO: implement createApi
  const posts = [
    'https://source.unsplash.com/featured/?mountains',
    'https://source.unsplash.com/featured/?sunrise',
    'https://source.unsplash.com/featured/?sea',
    'https://source.unsplash.com/featured/?sky',
    'https://source.unsplash.com/featured/?dirt'
  ];

  if (posts.length === 0) return null;

  return (
    <View className="w-full">
      <Text className="text-h6 text-gray-4 mb-2">
        {t('userDetails.recentPosts')}
      </Text>
      <View className="flex-row flex-wrap">
        {posts.slice(0, MAX_POSTS + 1).map((post, index) => (
          <TouchableOpacity
            onPress={() => console.log('TODO:implement press', post)}
            key={index}
          >
            <Image
              key={post}
              source={{ uri: post }}
              className="rounded-2xl"
              style={{
                ...styles.image,
                marginRight: index % 3 !== 2 ? GAP_SIZE : 0
              }}
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    marginBottom: GAP_SIZE,
    width: IMAGE_SIZE,
    height: IMAGE_SIZE
  }
});

export default PostsGrid;
