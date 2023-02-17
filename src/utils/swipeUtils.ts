import { Dimensions } from 'react-native';

//default react-native-deck-swiper threshold
const swiperThreshold = [
  Dimensions.get('window').width / 4,
  Dimensions.get('window').height / 5,
];

export const getButtonsFill = (x: number, y: number) => {
  const [xTresh, yTresh] = swiperThreshold;

  const dislikeBtn = x / -xTresh;
  const likeBtn = x / xTresh;

  const superlikeBtn = -y / yTresh;

  let trimmedResults = [dislikeBtn, superlikeBtn, likeBtn].map(val =>
    val > 1 ? 1 : val <= 0 ? 0 : val,
  );

  if (trimmedResults[0] === 1 || trimmedResults[2] === 1) {
    trimmedResults[1] = trimmedResults[1] - 0.1;
  }

  return trimmedResults;
};
