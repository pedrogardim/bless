import { Dimensions } from 'react-native';

export const getButtonsFill = (x: number) => {
  const xTresh = Dimensions.get('window').width / 4;

  const dislikeBtn = x / -xTresh;
  const likeBtn = x / xTresh;

  const trimmedResults = [dislikeBtn, likeBtn].map(val =>
    val > 1 ? 1 : val <= 0 ? 0 : val
  );

  return trimmedResults;
};

export const hexToRgb = (hex: string, alpha: number) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export const tutorialMockUser = {
  name: 'João',
  distance_in_meters: 3000,
  profile: {
    gender: 'male',
    birthday: new Date(1995, 11, 17),
    images: ['https://storage.googleapis.com/bless-storage/tutorial/t3.jpg'],
    place: 'São Paulo',
    interests: ['travel', 'beach', 'piano'],
    moreAboutMe: {
      church: ['pentecostal'],
      education: ['primary_school'],
      civilStatus: ['single'],
      children: ['no_children'],
      drink: ['no']
    }
  }
};
