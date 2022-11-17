import React from 'react'
import { useSelector } from 'react-redux'
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  SafeAreaView,
  TouchableHighlight,
} from 'react-native'
import Button from 'react-native-button'
import { useTheme, useTranslations } from 'dopenative'
import dynamicStyles from './styles'
import { useIap } from '../../Core/inAppPurchase/context'
import { useConfig } from '../../config'
import Swiper from 'react-native-swiper'

const MyProfileScreen = props => {
  const { localized } = useTranslations()
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)
  const config = useConfig()

  const { setSubscriptionVisible } = useIap()

  const currentUser = useSelector(state => state.auth.user)

  const detail = () => {
    props.navigation.navigate('AccountDetails', {
      form: config.editProfileFields,
      screenTitle: localized('Edit Profile'),
    })
  }

  const onUpgradeAccount = () => {
    setSubscriptionVisible(true)
  }

  const setting = () => {
    props.navigation.navigate('Settings', {
      userId: currentUser.id,
      form: config.userSettingsFields,
      screenTitle: localized('Settings'),
    })
  }

  const birthdayToYearAge = timestamp => {
    const age = new Date(new Date().getTime() - timestamp.seconds * 1000)
    return Math.abs(age.getUTCFullYear() - 1970)
  }

  const { name, photos, birthday } = currentUser
  return (
    <View style={styles.MainContainer}>
      <SafeAreaView style={styles.safeAreaContainer}>
        <View style={styles.MainContainer}>
          <View style={[styles.container, styles.profilePicContainer]}>
            <View style={styles.imageBlock}>
              <TouchableHighlight
                style={styles.imageContainer}
                onPress={detail}>
                <Image
                  style={[styles.image]}
                  source={
                    photos[0] ? { uri: photos[0] } : theme.icons.userAvatar
                  }
                  resizeMode="cover"
                />
              </TouchableHighlight>
              <TouchableOpacity style={styles.editButton} onPress={detail}>
                <Image style={styles.editIcon} source={theme.icons.edit} />
              </TouchableOpacity>
            </View>
            <View style={styles.nameView}>
              <Text style={styles.name}>
                {name}, {birthdayToYearAge(birthday)}
              </Text>
            </View>
          </View>
          <View style={[styles.section, styles.buttonsContainer]}>
            <View style={styles.optionView}>
              <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button} onPress={setting}>
                  <Image
                    style={styles.buttonIcon}
                    source={theme.icons.setting}
                  />
                </TouchableOpacity>
                <Text style={styles.textLabel}>{localized('Settings')}</Text>
              </View>
              <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button} onPress={detail}>
                  <Image
                    style={styles.buttonIcon}
                    source={theme.icons.userProfile}
                  />
                </TouchableOpacity>
                <Text style={styles.textLabel}>{localized('Profile')}</Text>
              </View>
            </View>
          </View>
          <View style={[styles.container, styles.premiumContainer]}>
            <Swiper
              showsButtons={false}
              loop={true}
              autoplayTimeout={4}
              autoplay
              activeDot={<View style={styles.activeDot} />}>
              {config.subscriptionSlideContents.map(e => (
                <View style={styles.slide}>
                  <View style={styles.slideTitleContainer}>
                    <Image style={styles.slideIcon} source={e.icon} />
                    <Text style={styles.slideTitle}>{e.title}</Text>
                  </View>

                  <Text style={styles.slideText}>{e.description}</Text>
                </View>
              ))}
            </Swiper>
            <Button
              containerStyle={styles.secondaryButtonContainer}
              style={styles.secondaryButtonText}
              onPress={onUpgradeAccount}>
              {localized('Upgrade to Bless Pro')}
            </Button>
          </View>
        </View>
      </SafeAreaView>
    </View>
  )
}

export default MyProfileScreen
