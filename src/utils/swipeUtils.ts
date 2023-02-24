import { Dimensions } from 'react-native';

export const getButtonsFill = (x: number) => {
  const xTresh = Dimensions.get('window').width / 4;

  const dislikeBtn = x / -xTresh;
  const likeBtn = x / xTresh;

  let trimmedResults = [dislikeBtn, likeBtn].map(val =>
    val > 1 ? 1 : val <= 0 ? 0 : val,
  );

  return trimmedResults;
};
