import React from 'react';
import { View, ScrollView, TouchableOpacity, Image, Modal } from 'react-native';
import { Text } from 'react-native-paper';
import Swiper from 'react-native-swiper';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { birthdayToYearAge } from '../../../utils';

import styles from './styles';

const UserDetailsModal = ({ user, isVisible, onClose }) => {
  const { t } = useTranslation();

  const { name, profile, distance_in_meters } = user || {};

  const insets = useSafeAreaInsets();

  const onGalleryItemPress = () => {};

  const distance_label =
    distance_in_meters > 0
      ? t('cards.distance_prefix') +
        parseInt(distance_in_meters / 1000, 10) +
        t('cards.distance_suffix')
      : '';

  if (!user) {
    return <></>;
  }

  return (
    <Modal animationType={'slide'} visible={isVisible}>
      <View style={styles.cardDetailContainer}>
        <TouchableOpacity
          style={[styles.closeButton, { marginTop: insets.top }]}
          onPress={onClose}
        >
          <Icon color="white" name="close" size={36} />
        </TouchableOpacity>
        <ScrollView
          style={styles.body}
          contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
        >
          <View style={[styles.photoView, { marginTop: insets.top }]}>
            <Swiper style={styles.wrapper} showsButtons={false} loop={false}>
              {profile?.images.map((image, i) => (
                <Image
                  key={'photos' + i}
                  style={styles.profilePhoto}
                  source={{ uri: image }}
                />
              ))}
            </Swiper>
          </View>
          <View style={styles.titleView}>
            <Text variant="titleLarge" style={styles.nameText}>
              {name}
            </Text>
            <Text style={styles.ageText}>
              {profile.birthday
                ? `${birthdayToYearAge(profile.birthday)} ${t('cards.years')}`
                : ''}
            </Text>
          </View>
          <View style={styles.captionView}>
            {profile?.faithDescription && (
              <View style={styles.itemView}>
                <Icon style={styles.icon} name="cross" size={20} />
                <Text style={styles.text}>{profile?.faithDescription}</Text>
              </View>
            )}
            {(profile?.place || distance_in_meters) && (
              <View style={styles.txtBox}>
                <Icon
                  style={styles.icon}
                  name="map-marker"
                  size={20}
                  color="white"
                />
                <Text style={styles.label}>
                  {profile?.place}
                  {profile?.place && distance_in_meters && ', '}
                  {distance_label}
                </Text>
              </View>
            )}
          </View>
          <View style={styles.lineView} />
          <View style={styles.bioView}>
            <Text style={styles.bioText}>"{profile?.bio}"</Text>
          </View>
          <View style={styles.instagramView}>
            <View style={styles.itemView}>
              <Text style={[styles.label, { fontWeight: 'bold' }]}>
                {t('Photos')}
              </Text>
            </View>

            {profile?.images.map((image, index) => (
              <TouchableOpacity
                onPress={() => onGalleryItemPress(index)}
                key={'image' + index}
                style={styles.myphotosItemView}
              >
                <Image
                  style={{ width: '100%', height: '100%' }}
                  source={{ uri: image }}
                />
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

export default UserDetailsModal;
