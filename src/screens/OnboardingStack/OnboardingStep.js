import React, { useState } from 'react';
import {
  TextInput,
  View,
  ScrollView,
  TouchableWithoutFeedback,
  Image,
} from 'react-native';
import { useTheme, Button, Text } from 'react-native-paper';
import { PhotoSelector, DatePicker, Spinner } from '@components';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { useTranslation } from 'react-i18next';

import checkValidation from '@utils/checkValidation';

import { getExpoPushToken } from '@utils/notificationsUtils';
import { getLocation } from '@utils/locationUtils';

import styles from './styles';

const OnboardingStep = ({
  screen,
  navigation,
  toNextScreen,
  user,
  index,
  updateUserProfile,
}) => {
  const [errorMessage, setErrorMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const { colors } = useTheme();
  const { t, i18n } = useTranslation();

  const value = screen === 'name' ? user.name : user.profile[screen];

  const validateField = () => checkValidation(screen, value);

  const handleDisabledButtonPress = () => {
    const { isValid, error } = validateField();
    if (!isValid) {
      setErrorMessage(error);
    }
  };

  const handleButtonPress = async () => {
    if (screen === 'location') {
      setIsLoading(true);
      const userLocation = await getLocation();
      setIsLoading(false);
      if (userLocation) {
        updateUserProfile('location', userLocation);
      }
    }
    if (screen === 'notifications') {
      setIsLoading(true);
      const userToken = await getExpoPushToken();
      setIsLoading(false);
      if (userToken) {
        updateUserProfile('expoPushTokens', [userToken]);
      }
    }
    toNextScreen({ index, stepsNavigation: navigation });
  };

  const onChange = newValue => {
    setErrorMessage(null);
    updateUserProfile(screen, newValue);
  };

  let content = (
    <>
      <TextInput
        autoFocus
        style={[styles.input, { borderColor: colors.outline }]}
        placeholder={t(`onboarding.${screen}.placeholder`)}
        placeholderTextColor="#aaaaaa"
        onChangeText={text => onChange(text)}
        value={typeof value === 'string' ? value : ''}
        underlineColorAndroid="transparent"
        autoCorrect={false}
        spellCheck={false}
      />
      {i18n.exists(`onboarding.${screen}.description`) && (
        <View style={styles.fieldDescriptionContainer}>
          <Text style={styles.fieldDescriptionText}>
            {t(`onboarding.${screen}.description`)}
          </Text>
        </View>
      )}
    </>
  );

  if (screen === 'rules') {
    content = [...Array(3)].map((e, i) => (
      <View style={styles.textContainer} key={i}>
        <Icon style={styles.tickIcon} name="check" size={20} />
        <Text style={[styles.subTitle, { color: colors.primary }]}>
          {t(`onboarding.rules.header${i + 1}`)}
        </Text>
        <View style={styles.flexWrap} />
        <Text style={styles.text}>{t(`onboarding.rules.text${i + 1}`)}</Text>
      </View>
    ));
  }

  if (screen === 'startUsing') {
    content = (
      <Image
        style={styles.illustration}
        source={require('@assets/images/undraw_order_confirmed.png')}
      />
    );
  }
  if (screen === 'location' || screen === 'notifications') {
    content = (
      <>
        {screen === 'location' && (
          <Image
            style={styles.illustration}
            source={require('@assets/images/undraw_my_current_location.png')}
          />
        )}
        {screen === 'notifications' && (
          <Image
            style={styles.illustration}
            source={require('@assets/images/undraw_push_notifications.png')}
          />
        )}
        <Text style={styles.conditionsText}>
          {t(`onboarding.${screen}.text`)}
        </Text>
        {isLoading && (
          <View style={styles.spinnerContainer}>
            <Spinner />
          </View>
        )}
      </>
    );
  }

  if (screen === 'gender') {
    content = ['male', 'female'].map(gender => (
      <Button
        key={gender}
        mode={value === gender ? 'contained' : 'outlined'}
        style={styles.genderButton}
        contentStyle={styles.genderButtonContent}
        icon={`human-${gender}`}
        onPress={() => onChange(gender)}
      >
        {t(`onboarding.gender.${gender}`)}
      </Button>
    ));
  }
  if (screen === 'birthday') {
    content = (
      <DatePicker
        inline
        onChange={date => onChange(date)}
        initialDate={value}
      />
    );
  }
  if (screen === 'images') {
    content = <PhotoSelector images={value} onChange={onChange} />;
  }

  return (
    <ScrollView
      contentContainerStyle={styles.scrollStyle}
      style={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.title, { color: colors.primary }]}>
        {t(`onboarding.${screen}.title`)}
      </Text>
      {content}
      {errorMessage && (
        <View style={styles.fieldDescriptionContainer}>
          <Text style={styles.invalidText}>
            {t(`validation.${errorMessage}`)}
          </Text>
        </View>
      )}
      <TouchableWithoutFeedback onPress={handleDisabledButtonPress}>
        <Button
          disabled={!validateField().isValid}
          onPress={handleButtonPress}
          mode="contained"
          style={styles.button}
        >
          {t(
            `onboarding.${
              screen === 'rules'
                ? 'accept'
                : screen === 'startUsing'
                ? 'startUsingBless'
                : 'next'
            }`,
          )}
        </Button>
      </TouchableWithoutFeedback>
    </ScrollView>
  );
};

export default OnboardingStep;
