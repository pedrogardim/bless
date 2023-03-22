import React from 'react';
import { View, ImageBackground } from 'react-native';
import { Text } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';

//@ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import styles from './styles';

type TutorialCardProps = {
  index: number;
};

const TutorialCard = ({ index }: TutorialCardProps) => {
  const { t } = useTranslation();

  const dislikeTuto = (
    <>
      <Icon name="arrow-left-top-bold" size={108} color="white" />
      <Text style={styles.tutorialText}>{t('tutorial.dislikeText1')}</Text>
      <View style={{ ...styles.displayButton, borderColor: '#e8315b' }}>
        <Icon name="close" size={24} color="#e8315b" />
      </View>
    </>
  );

  const likeTuto = (
    <>
      <Icon name="arrow-right-top-bold" size={108} color="white" />
      <Text style={styles.tutorialText}>{t('tutorial.likeText1')}</Text>
      <View style={{ ...styles.displayButton, borderColor: '#44d48c' }}>
        <Icon name="heart" size={24} color="#44d48c" />
      </View>
      <Text style={styles.tutorialText}>{t('tutorial.likeText2')}</Text>
    </>
  );

  const tapTuto = (
    <>
      <Icon name="gesture-tap" size={108} color="white" />
      <Text style={styles.tutorialText}>{t('tutorial.tapText')}</Text>
    </>
  );

  const moreActionsTuto = (
    <>
      <Text style={styles.tutorialText}>{t('tutorial.moreActions1')}</Text>
      <View style={{ ...styles.displayButton, borderColor: '#ea7efc' }}>
        <Icon name="arrow-u-left-top" size={24} color="#ea7efc" />
      </View>
      <Text style={styles.tutorialText}>{t('tutorial.moreActions2')}</Text>
      <View style={{ ...styles.displayButton, borderColor: '#3c94dc' }}>
        <Icon name="star" size={24} color="#3c94dc" />
      </View>
      <Text style={styles.tutorialText}>{t('tutorial.moreActions3')}</Text>
      <Text style={styles.tutorialText}>{t('tutorial.onlyGold')}</Text>
    </>
  );

  const tutorials = [dislikeTuto, likeTuto, tapTuto, moreActionsTuto];

  return (
    <View style={styles.card}>
      <ImageBackground
        source={{
          uri: `https://storage.googleapis.com/bless-storage/tutorial/t${
            index + 1
          }.jpg`,
        }}
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.3)', 'black']}
          style={styles.gradientOverlay}
        />
        <View style={styles.tutorialContent}>{tutorials[index]}</View>
      </ImageBackground>
    </View>
  );
};

export default TutorialCard;
