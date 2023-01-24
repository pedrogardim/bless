import React, { useState, useEffect } from 'react'
import { StyleSheet, View, TouchableHighlight } from 'react-native'
import ProgressCircle from 'react-native-progress-circle'
import { ifIphoneX } from 'react-native-iphone-x-helper'
import FastImage from 'react-native-fast-image'
import { size } from '../../helpers/devices'
import * as Statics from '../../helpers/statics'

const ads = [
  'https://firebasestorage.googleapis.com/v0/b/blessapp-dce79.appspot.com/o/313117927_5783923864986710_7662200717237199215_n.jpg?alt=media&token=43f96ba4-629b-4969-8028-ab3a79976f79',
  'https://firebasestorage.googleapis.com/v0/b/blessapp-dce79.appspot.com/o/83629708_568364233758129_6062835396366817271_n.jpg?alt=media&token=b41fafd2-d4b3-44f6-a125-c74c827424a3',
  'https://firebasestorage.googleapis.com/v0/b/blessapp-dce79.appspot.com/o/294319334_5491111174267982_2864776046254923667_n.jpg?alt=media&token=32ac4a24-c680-42af-85c7-b0475c411f61',
]

const AdCard = ({ isFocused, onAdBlock }) => {
  const [progress, setProgress] = useState(0)
  const [timer, setTimer] = useState(null)
  const [adPicIndex, setadPicIndex] = useState(
    Math.floor(Math.random() * ads.length),
  )

  const blockDuration = 8

  useEffect(() => {
    if (isFocused) {
      onAdBlock(true)
      const t = setInterval(() => {
        setProgress(prev => prev + 100 / 60 / blockDuration)
      }, 100 / 60)
      setTimer(t)
    }
  }, [isFocused])

  useEffect(() => {
    if (progress >= 100) {
      onAdBlock(false)
      clearInterval(timer)
    }
  }, [progress])

  return (
    <TouchableHighlight onPress={() => console.log('ad card tapped')}>
      <View style={[styles.container, styles.cardStyle]}>
        {progress < 100 && (
          <ProgressCircle
            percent={progress}
            radius={16}
            borderWidth={6}
            color="#eb5a6d"
            shadowColor="darkgray"
            bgColor="white"
            outerCircleStyle={{
              position: 'absolute',
              right: 24,
              top: 16 + ifIphoneX(28, 0),
              zIndex: 1,
            }}
          />
        )}
        <FastImage
          source={{ uri: ads[adPicIndex] }}
          style={styles.news_image_style}
        />
      </View>
    </TouchableHighlight>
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
