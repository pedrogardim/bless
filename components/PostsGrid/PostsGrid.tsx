import { View, StyleSheet, Dimensions } from 'react-native';

import { Image } from 'uikit';

const GAP_SIZE = 8;
const IMAGE_SIZE = (Dimensions.get('window').width - 32 - 3 * GAP_SIZE) / 3;

interface PostsGridProps {
  userId: string;
}

const PostsGrid: React.FC<PostsGridProps> = ({ userId }) => {
  const posts = [
    'https://source.unsplash.com/featured/?mountains',
    'https://source.unsplash.com/featured/?sunrise',
    'https://source.unsplash.com/featured/?sea',
    'https://source.unsplash.com/featured/?sky',
    'https://source.unsplash.com/featured/?dirt'
  ];
  return (
    <View className="flex-row flex-wrap">
      {posts.map(post => (
        <Image
          key={post}
          source={{ uri: post }}
          className="aspect-square rounded-2xl"
          style={styles.image}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    marginBottom: GAP_SIZE,
    marginLeft: GAP_SIZE,
    width: IMAGE_SIZE
  }
});

export default PostsGrid;
