import { View, StyleSheet, Dimensions } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Image, Spinner, Text } from 'uikit';
import { TouchableOpacity } from 'react-native-gesture-handler';

import { useGetMyPostsQuery } from 'store/postsApi';
import { useRouter } from 'expo-router';

const GAP_SIZE = 8;
const IMAGE_SIZE =
  (Dimensions.get('window').width - 32 - 2.0001 * GAP_SIZE) / 3;
const MAX_POSTS = 12;

interface PostsGridProps {
  userId: string;
}

const PostsGrid: React.FC<PostsGridProps> = ({ userId }) => {
  const { t } = useTranslation();
  const router = useRouter();

  const { data: userPosts, isLoading } = useGetMyPostsQuery(userId);

  if (userPosts?.length === 0) return null;

  if (isLoading) return <Spinner />;

  return (
    <View className="w-full">
      <Text className="text-h6 text-gray-4 mb-2">
        {t('userDetails.recentPosts')}
      </Text>
      <View className="flex-row flex-wrap">
        {userPosts?.slice(0, MAX_POSTS + 1).map((post, index) => (
          <TouchableOpacity
            onPress={() => {
              router.back();
              router.push({
                pathname: 'settings/userposts',
                params: { userId: post.userId, userName: post.userData.name }
              });
            }}
            key={index}
          >
            <Image
              key={post._id}
              source={{ uri: post.imageUrl }}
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
