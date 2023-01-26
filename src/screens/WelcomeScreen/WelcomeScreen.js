import { View, Image, Dimensions } from 'react-native';
import { Button, Text } from 'react-native-paper';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';

import Swiper from 'react-native-swiper';

import styles from './styles';
import BlessLogo from '../../../assets/bless-logo.png';

const WelcomeScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const handleSkip = () => navigation.navigate('Home');

  const slides = [
    {
      title: t('WelcomeScreen.header1'),
      text: t('WelcomeScreen.text1'),
      icon: (
        <Image
          source={BlessLogo}
          style={{ height: 98 }}
          resizeMode="contain"
        />
      ),
    },
    {
      title: t('WelcomeScreen.header2'),
      text: t('WelcomeScreen.text2'),
      icon: (
        <Icon
          name="chat"
          color="white"
          size={98}
        />
      ),
    },
    {
      title: t('WelcomeScreen.header3'),
      text: t('WelcomeScreen.text3'),
      icon: (
        <Icon
          name="forum-outline"
          color="white"
          size={98}
        />
      ),
    },
    {
      title: t('WelcomeScreen.header4'),
      text: t('WelcomeScreen.text4'),
      icon: (
        <Icon
          name="cross"
          color="white"
          size={98}
        />
      ),
    },
  ];

  return (
    <View style={{ ...styles.container, backgroundColor: colors.primary }}>
      <Swiper
        loop={false}
        dot={<View style={styles.swiperDot} />}
        activeDot={<View style={styles.swiperActiveDot} />}
        style={styles.swiper}
        containerStyle={styles.swiperContainer}
        // paginationStyle={{ position: 'absolute', top: 0 }}
      >
        {slides.map((slide, index) => (
          <View
            style={styles.slide}
            key={index}
          >
            <View style={styles.swiperImageView}>{slide.icon}</View>
            <Text
              variant="displaySmall"
              style={styles.title}
            >
              {slide.title}
            </Text>
            <Text
              variant="bodyLarge"
              style={styles.text}
            >
              {slide.text}
            </Text>
          </View>
        ))}
      </Swiper>
      <View style={styles.buttonsContainer}>
        <Button
          uppercase
          textColor="white"
          style={{ borderColor: 'white' }}
          contentStyle={{ flexDirection: 'row-reverse' }}
          icon="chevron-right"
          onPress={handleSkip}
        >
          {t('WelcomeScreen.skip')}
        </Button>
      </View>
    </View>
  );
};

export default WelcomeScreen;
