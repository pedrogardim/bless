import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  Image,
  Modal,
} from 'react-native';
import Swiper from 'react-native-swiper';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import styles from './styles';

const UserDetailsModal = ({ user, closeDetails }) => {
  const { t } = useTranslation();

  const { name, place, distance, bio, photos, faithDescription } = user || {};

  const insets = useSafeAreaInsets();

  const onGalleryItemPress = () => {};

  const distance_label =
    t('cards.distance_prefix') + distance + t('cards.distance_suffix');

  if (!user) return '';

  return (
    <Modal animationType={'slide'} visible={!!user}>
      <View style={styles.cardDetailContainer}>
        <TouchableOpacity
          style={[styles.closeButton, { marginTop: insets.top }]}
          onPress={closeDetails}>
          <Icon color="white" name="close" size={36} />
        </TouchableOpacity>
        <ScrollView
          style={styles.body}
          contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>
          <View style={[styles.photoView, { marginTop: insets.top }]}>
            <Swiper style={styles.wrapper} showsButtons={false} loop={false}>
              {photos.map((photo, i) => (
                <Image
                  key={'photos' + i}
                  style={styles.profilePhoto}
                  source={{ uri: photo }}
                />
              ))}
            </Swiper>
          </View>
          <View style={styles.titleView}>
            <Text style={styles.nameText}>{name}</Text>
            <Text style={styles.ageText}>
              {/* birthdayToYearAge */ 23 + ' anos'}
            </Text>
          </View>
          <View style={styles.captionView}>
            <View style={styles.itemView}>
              <Icon style={styles.icon} name="cross" size={20} />
              <Text style={styles.text}>{faithDescription}</Text>
            </View>
            {distance && (
              <View style={styles.itemView}>
                <Icon style={styles.icon} name="map-marker" size={20} />
                <Text style={styles.text}>
                  {place}, {distance_label}
                </Text>
              </View>
            )}
          </View>
          <View style={styles.lineView} />
          <View style={styles.bioView}>
            <Text style={styles.bioText}>"{bio}"</Text>
          </View>
          <View style={styles.instagramView}>
            <View style={styles.itemView}>
              <Text style={[styles.label, { fontWeight: 'bold' }]}>
                {t('Photos')}
              </Text>
            </View>

            {photos.map((item, index) => (
              <TouchableOpacity
                onPress={() => onGalleryItemPress(index)}
                key={'item' + index}
                style={styles.myphotosItemView}>
                <Image
                  style={{ width: '100%', height: '100%' }}
                  source={{ uri: item }}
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
