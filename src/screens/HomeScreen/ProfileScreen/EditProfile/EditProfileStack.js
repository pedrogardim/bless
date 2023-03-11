import React, { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';

import { HeaderBackButton } from '@react-navigation/elements';

import EditProfileScreen from './EditProfileScreen/EditProfileScreen';
import BasicInfoScreen from './BasicInfoScreen/BasicInfoScreen';

import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { updateUser } from '../../../../store/appUserSlice';

import checkValidation from '../../../../utils/checkValidation';

import styles from './styles';

const Stack = createNativeStackNavigator();

const EditProfileStack = ({ navigation }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { appUser } = useSelector(state => state.appUser);
  const [modifiedUser, setModifiedUser] = useState(
    JSON.parse(JSON.stringify(appUser)),
  );
  const [isModified, setIsModified] = useState(false);
  const [hasToSaveImages, setHasToSaveImages] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const hasErrors = Object.keys(fieldErrors).length > 0;

  const saveUserChanges = () => {
    dispatch(updateUser(appUser._id, modifiedUser));
    setIsModified(false);
    navigation.navigate('Home');
  };

  useEffect(() => {
    //update modifiedUser on appUser updated
    setModifiedUser(JSON.parse(JSON.stringify(appUser)));
  }, [appUser]);

  useEffect(() => {
    if (hasToSaveImages) {
      dispatch(updateUser(appUser._id, modifiedUser));
      setIsModified(false);
      setHasToSaveImages(false);
    }
  }, [hasToSaveImages, dispatch, appUser._id, modifiedUser]);

  const updateUserProfile = (key, value) => {
    setIsModified(true);

    let validation = checkValidation(key, value);

    setFieldErrors(prev => {
      let newErrors = { ...prev };
      if (!validation.isValid) {
        newErrors[key] = t(`validation.${validation.error}`);
      } else {
        delete newErrors[key];
      }
      return newErrors;
    });

    setModifiedUser(prev => {
      const newUser = { ...prev };
      if (key === 'name') {
        newUser.name = value;
      } else {
        newUser.profile[key] = value;
        let isMale = newUser.profile.gender === 'male';
        newUser.preferences.showMen = !isMale;
        newUser.preferences.showWomen = isMale;
      }
      return newUser;
    });
    if (key === 'images') {
      setHasToSaveImages(true);
    }
  };

  const handleNavBack = () => {
    isModified ? createUnsavedAlert() : navigation.goBack();
  };

  const createUnsavedAlert = () =>
    Alert.alert(
      t('profile.alert.youHaveUnsavedChanges'),
      t('profile.alert.keepOrDiscart'),
      [
        {
          text: t('ui.discart'),
          onPress: () => navigation.goBack(),
          style: 'destructive',
        },
        { text: t('ui.save'), onPress: saveUserChanges },
      ],
    );

  const renderBackButton = props => (
    <HeaderBackButton
      {...props}
      style={styles.headerBackButton}
      labelVisible={true}
      disabled={hasErrors}
      label={t('navigation.back')}
      onPress={handleNavBack}
    />
  );

  return (
    <Stack.Navigator
      initialRouteName="MainProfile"
      screenOptions={{
        headerTintColor: colors.primary,
        headerBackTitle: t('navigation.back'),
        headerTitleStyle: {
          color: colors.onBackground,
        },
      }}
    >
      <Stack.Screen
        name="MainProfile"
        options={{
          title: t('profile.myProfile'),
          headerLeft: renderBackButton,
        }}
      >
        {props => (
          <EditProfileScreen
            {...props}
            modifiedUser={modifiedUser}
            updateUserProfile={updateUserProfile}
            saveUserChanges={saveUserChanges}
            fieldErrors={fieldErrors}
          />
        )}
      </Stack.Screen>
      <Stack.Screen
        name="BasicInfo"
        options={{
          title: t('profile.basicInfo'),
        }}
      >
        {props => (
          <BasicInfoScreen
            {...props}
            modifiedUser={modifiedUser}
            updateUserProfile={updateUserProfile}
            saveUserChanges={saveUserChanges}
            fieldErrors={fieldErrors}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

export default EditProfileStack;
