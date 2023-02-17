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

export const hexToRgb = (hex: string, alpha?: number) => {
  let result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? 'rgba(' +
        parseInt(result[1], 16) +
        ',' +
        parseInt(result[2], 16) +
        ',' +
        parseInt(result[3], 16) +
        ',' +
        alpha || 0 + ')'
    : 'transparent';
};
