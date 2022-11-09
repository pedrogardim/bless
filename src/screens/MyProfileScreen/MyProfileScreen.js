import React, { useRef, useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  StatusBar,
  SafeAreaView,
} from 'react-native'
import { useTheme, useTranslations } from 'dopenative'
import { logout } from '../../Core/onboarding/redux/auth'
import dynamicStyles from './styles'
import { useIap } from '../../Core/inAppPurchase/context'
import { useConfig } from '../../config'
import { useAuth } from '../../Core/onboarding/hooks/useAuth'

import PhotoSelector from '../../components/PhotoSelector'

const MyProfileScreen = props => {
  const { localized } = useTranslations()
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)
  const config = useConfig()
  const authManager = useAuth()

  const { setSubscriptionVisible } = useIap()

  const dispatch = useDispatch()
  const currentUser = useSelector(state => state.auth.user)

  var selectedItemIndex = -1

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

  const blocked = () => {
    props.navigation.navigate('BlockedUsers')
  }

  const onLogout = () => {
    authManager?.logout(currentUser)
    dispatch(logout())
    props.navigation.navigate('LoadScreen')
  }

  const { firstName, lastName, profilePictureURL } = currentUser
  const userLastName = currentUser && lastName ? lastName : ' '
  const userfirstName = currentUser && firstName ? firstName : ' '

  return (
    <View style={styles.MainContainer}>
      <SafeAreaView style={styles.safeAreaContainer}>
        <View style={styles.MainContainer}>
          <ScrollView style={styles.body}>
            {/* <View style={styles.profilePictureContainer}>
              <TNProfilePictureSelector
                setProfilePictureFile={updateProfilePictureURL}
                profilePictureURL={profilePictureURL}
              />
            </View> */}
            <View style={styles.nameView}>
              <Text style={styles.name}>
                {userfirstName + ' ' + userLastName}
              </Text>
            </View>
            <PhotoSelector />
            <TouchableOpacity style={styles.optionView} onPress={detail}>
              <View style={styles.iconView}>
                <Image
                  style={{
                    width: 25,
                    height: 25,
                    tintColor: '#687cf0',
                    resizeMode: 'cover',
                  }}
                  source={theme.icons.account}
                />
              </View>
              <View style={styles.textView}>
                <Text style={styles.textLabel}>
                  {localized('Account Details')}
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.optionView}
              onPress={onUpgradeAccount}>
              <View style={styles.iconView}>
                <Image
                  style={{
                    width: 25,
                    height: 25,
                    resizeMode: 'cover',
                  }}
                  source={theme.icons.vip}
                />
              </View>
              <View style={styles.textView}>
                <Text style={styles.textLabel}>
                  {localized('Upgrade account')}
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionView} onPress={setting}>
              <View style={styles.iconView}>
                <Image
                  style={{
                    width: 25,
                    height: 25,
                    tintColor: '#9a91c4',
                    resizeMode: 'cover',
                  }}
                  source={theme.icons.setting}
                />
              </View>
              <View style={styles.textView}>
                <Text style={styles.textLabel}>{localized('Settings')}</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionView} onPress={blocked}>
              <View style={styles.iconView}>
                <Image
                  style={{
                    width: 25,
                    height: 25,
                    tintColor: '#9a91c4',
                    resizeMode: 'cover',
                  }}
                  source={theme.icons.blockedUser}
                />
              </View>
              <View style={styles.textView}>
                <Text style={styles.textLabel}>
                  {localized('Blocked Users')}
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.logoutView} onPress={onLogout}>
              <Text style={styles.textLabel}>{localized('Logout')}</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </SafeAreaView>
    </View>
  )
}

export default MyProfileScreen
