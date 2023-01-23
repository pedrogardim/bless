import React from 'react'
import { Image, Text, View, ScrollView } from 'react-native'
import { useTheme, useTranslations } from 'dopenative'
//import Button from '@ui/button'
import Button from '@ui/button'
import dynamicStyles from './styles'

function ConditionsScreen({ screen, navigation }) {
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)
  const { localized } = useTranslations()
  return (
    <ScrollView
      contentContainerStyle={styles.scrollStyle}
      style={styles.container}>
      <Text style={styles.title}>{screen.title}</Text>
      {screen.texts.map((e, i) => (
        <View style={styles.textContainer} key={i}>
          <Image style={styles.tickIcon} source={theme.icons.tick} />
          <Text style={styles.subTitle}>{e.title}</Text>
          <View style={styles.flexWrap} />
          <Text style={styles.text}>{e.text}</Text>
        </View>
      ))}
      <Button
        containerStyle={styles.buttonContainer}
        style={styles.buttonText}
        onPress={() => navigation.navigate('name')}>
        {localized('Accept')}
      </Button>
    </ScrollView>
  )
}

export default ConditionsScreen
