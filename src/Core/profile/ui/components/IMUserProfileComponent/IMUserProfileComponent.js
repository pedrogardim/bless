import React, { useState } from 'react'
import { Text, View, StatusBar } from 'react-native'
import { useSelector } from 'react-redux'
import { useTheme, useTranslations } from 'dopenative'
import dynamicStyles from './styles'
import IMProfileItemView from '../IMProfileItemView/IMProfileItemView'
import { useCurrentUser } from '../../../../onboarding'

const IMUserProfileComponent = props => {
  const { menuItems, onUpdateUser, onLogout } = props

  const currentUser = useCurrentUser()

  const { photos, id } = currentUser

  const { localized } = useTranslations()
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)

  const [profilePicture, setProfilePicture] = useState(photos[0])

  const displayName = () => {
    const { firstName, lastName, fullname } = currentUser
    if (
      (firstName && firstName.length > 0) ||
      (lastName && lastName.length > 0)
    ) {
      return firstName + ' ' + lastName
    }
    return fullname || ''
  }

  const renderMenuItem = (menuItem, index) => {
    const { title, icon, onPress, tintColor } = menuItem
    return (
      <IMProfileItemView
        title={title}
        icon={icon}
        iconStyle={{ tintColor: tintColor }}
        onPress={onPress}
        key={index}
      />
    )
  }

  const myProfileScreenContent = () => {
    return (
      <>
        <View style={styles.container}>
          <StatusBar
          // backgroundColor={useDynamicValue('#ffffff', '#121212')}
          // barStyle={useDynamicValue('dark-content', 'light-content')}
          />
          <Text style={styles.userName}>{displayName()}</Text>
          {menuItems.map((menuItem, index) => {
            return renderMenuItem(menuItem, index)
          })}
          <Text onPress={onLogout} style={styles.logout}>
            {localized('Logout')}
          </Text>
        </View>
      </>
    )
  }

  return <>{myProfileScreenContent()}</>
}

export default IMUserProfileComponent
