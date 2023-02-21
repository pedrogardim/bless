import React, { useState } from 'react';
import {
  TextInput,
  View,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import { useTheme, Button, Text } from 'react-native-paper';
import { PhotoSelector, DatePicker } from '@ui/components';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { useTranslation } from 'react-i18next';

import checkValidation from '../../utils/checkValidation';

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

  const handleButtonPress = () => {
    toNextScreen({ index, stepsNavigation: navigation });
  };

  const onChange = value => {
    setErrorMessage(null);
    updateUserProfile(screen, value);
  };

  let content = (
    <TextInput
      autoFocus
      style={[styles.input, { borderColor: colors.outline }]}
      placeholder={t(`onboarding.${screen}.placeholder`)}
      placeholderTextColor="#aaaaaa"
      onChangeText={text => onChange(text)}
      value={value}
      underlineColorAndroid="transparent"
      autoCorrect={false}
      spellCheck={false}
    />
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

  if (screen === 'permissions') {
    content = (
      <>
        <Text style={styles.conditionsText}>
          {t('onboarding.permissions.text')}
        </Text>
        {['Location', 'Notification'].map((perm, i) => (
          <View style={styles.textContainer} key={i}>
            <Icon
              style={styles.tickIcon}
              name={perm === 'Location' ? 'map-marker' : 'bell'}
              color={colors.primary}
              size={20}
            />
            <Text style={[styles.subTitle, { color: colors.primary }]}>
              {t(`onboarding.permissions.activate${perm}`)}
            </Text>
            <View style={styles.flexWrap} />
            <Text style={styles.text}>
              {t(`onboarding.permissions.text${perm}`)}
            </Text>
          </View>
        ))}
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
      {i18n.exists(`onboarding.${screen}.description`) && (
        <View style={styles.fieldDescriptionContainer}>
          <Text style={styles.fieldDescriptionText}>
            {t(`onboarding.${screen}.description`)}
          </Text>
        </View>
      )}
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
          style={[
            styles.button,
            //!validateField().isValid && styles.invalidButton,
          ]}
        >
          {t(
            `onboarding.${
              screen === 'rules'
                ? 'accept'
                : screen === 'permissions'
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
