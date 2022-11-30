import React, { useState, useEffect } from 'react'
import {
  StyleSheet,
  View,
} from 'react-native'
import ProgressCircle from 'react-native-progress-circle'
import { ifIphoneX } from 'react-native-iphone-x-helper'
import FastImage from 'react-native-fast-image'
import { useTheme, useTranslations } from 'dopenative'
import { size } from '../../helpers/devices'
import * as Statics from '../../helpers/statics'

const ads = [
  "https://scontent-mad1-2.xx.fbcdn.net/v/t1.6435-9/194751183_4197193040326475_7352345712185619171_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=9267fe&_nc_ohc=rpKR6ofXWAkAX92Py_8&_nc_oc=AQkVuqUAD8_KxM8RGeUOruj6HEz61oSOZqJ_Z8bcTMX2Ub4UzgokuNHIStFWAdvBge0&tn=kOR-tohrnXRRgjNQ&_nc_ht=scontent-mad1-2.xx&oh=00_AfDX2rXIxbYXtL1qesAw0sIUfV8scEckcjP5ITgctg1ujg&oe=63AD71B1",
  "https://scontent-mad1-2.xx.fbcdn.net/v/t1.6435-9/188149283_4153089104736869_838034506059185175_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=9267fe&_nc_ohc=rBXdOcfUFPQAX9dwwNn&_nc_ht=scontent-mad1-2.xx&oh=00_AfCIDFK0cvvuOlr683a7fdGPdLsCH6mXu0-MBqqCFIMHLA&oe=63AD73B7"
]


const AdCard = ({ card, isFocused, setIsBlocked, index }) => {
  const { localized } = useTranslations()
  const { theme } = useTheme()

  const [progress, setProgress] = useState(0)
  const [adPicIndex, setadPicIndex] = useState(Math.floor(Math.random() * ads.length))

  const blockDuration = 8;

  useEffect(() => {
    if (isFocused) {
      setIsBlocked(true)
      setInterval(() => {
        setProgress(prev => prev + (100 / 60 / blockDuration))
      }, 100 / 60)
    }
  }, [isFocused])

  useEffect(() => {
    progress >= 100 && setIsBlocked(false)
  }, [progress])

  return (
    <View style={[styles.container, styles.cardStyle]}>
      {progress < 100 && <ProgressCircle
        percent={progress}
        radius={16}
        borderWidth={6}
        color='#eb5a6d'
        shadowColor="darkgray"
        bgColor="white"
        outerCircleStyle={{
          position: "absolute", right: 24, top: 16 + ifIphoneX(28, 0), zIndex: 1
        }}
      />}
      <FastImage source={{ uri: ads[adPicIndex] }} style={styles.news_image_style} />
      <View style={styles.adSeenLayer} />
    </View>
  )
}

const undoIconSize = size(20)
const undoIconContainerSize = undoIconSize + 8

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  cardStyle: {
    position: 'absolute',
    top: 0,
    ...ifIphoneX(
      {
        bottom: 0,
      },
      {
        bottom: 65,
      },
    ),
    left: 0,
    right: 0,
    width: Statics.DEVICE_WIDTH,
  },
  news_image_style: {
    width: Statics.DEVICE_WIDTH - size(25),
    height: Statics.DEVICE_HEIGHT * 0.68, // FIX ME ITS BAD
    flexDirection: 'column',
    justifyContent: 'flex-end',
    marginHorizontal: size(10),
    ...ifIphoneX(
      {
        marginTop: size(28),
      },
      {
        marginTop: 0,
      },
    ),
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: 'white',
  },
  adSeenLayer: {
    height: 99999,
    width: 99999,
    background: 'black',
    position: 'absolute',
  },
  userDetailContainer: {
    flex: 4,
  },
  undoIconContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingBottom: 7,
  },
  roundUndoIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: undoIconContainerSize + 7,
    width: undoIconContainerSize + 7,
    borderRadius: Math.floor(undoIconContainerSize + 7 / 2),
    backgroundColor: '#e95c6f',
    zIndex: 2,
  },
  name_style: {
    fontSize: size(24),
    fontWeight: '700',
    color: 'white',
    marginBottom: size(5),
    backgroundColor: 'transparent',
  },
  txtBox: {
    marginTop: size(3),
    flexDirection: 'row',
  },
  icon: {
    width: size(20),
    height: size(20),
    tintColor: 'white',
    resizeMode: 'contain',
  },
  label: {
    paddingLeft: size(10),
    fontSize: size(16),
    fontWeight: '400',
    color: 'white',
    backgroundColor: 'transparent',
  },
  detailBtn: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    // zIndex: 3000
  },
})

export default AdCard
