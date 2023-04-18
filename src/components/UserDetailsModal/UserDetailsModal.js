import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
  Alert,
} from 'react-native';
import { Button, Text } from 'react-native-paper';
import Swiper from 'react-native-swiper';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
//@ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { birthdayToYearAge } from '@utils';
import { moreAboutMeIconsMap as iconsMap } from '@utils/profileUtils';
import { deleteMatch } from '@store/matchesSlice';
import { saveRelation } from '@store/cardsSlice';
import { getCards } from '@store/cardsSlice';

import Tag from '../Tag/Tag';

import styles from './styles';
import ReportDialog from '../ReportDialog/ReportDialog';

const UserDetailsModal = ({
  user,
  isVisible,
  onClose,
  onReported,
  matchId,
  isTutorialCard,
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  const [reportDialogOpen, setReportDialogOpen] = useState(false);
  const { matches } = useSelector(state => state.matches);
  const { appUser } = useSelector(state => state.appUser);
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { name, profile, distance_in_meters, _id, plan } = user || {};

  const onGalleryItemPress = () => {};

  const distance_label =
    distance_in_meters > 0
      ? t('cards.distance_prefix') +
        Math.floor(distance_in_meters / 1000) +
        t('cards.distance_suffix')
      : '';

  const openBlockAlert = () => {
    Alert.alert(`${t('match.block')} ${name}?`, t('report.reportDisclaimer'), [
      { text: t('ui.cancel'), style: 'cancel' },
      {
        text: t('match.block'),
        onPress: () => {
          dispatch(saveRelation(appUser._id, _id, 'dislike'));
          matches.map(match => {
            if (match._id === matchId) {
              dispatch(deleteMatch(match));
            }
          });
          dispatch(getCards(appUser));
          onClose();
          onReported();
        },
        style: 'destructive',
      },
    ]);
  };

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
            <Text
              variant="headlineMedium"
              style={styles.nameText}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {name}
            </Text>
            {plan === 'gold' && (
              <Icon
                name="check-decagram"
                size={24}
                color="#fcc703"
                style={styles.goldIcon}
              />
            )}
            <Text variant="titleLarge" style={styles.ageText}>
              {profile.birthday
                ? `${birthdayToYearAge(profile.birthday)} ${t('cards.years')}`
                : ''}
            </Text>
          </View>
          <View style={styles.captionView}>
            {profile?.faithDescription && (
              <View style={styles.itemView}>
                <Icon name="cross" size={20} />
                <Text
                  style={styles.text}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {profile?.faithDescription}
                </Text>
              </View>
            )}
            {(profile?.place || distance_in_meters) && (
              <View style={styles.itemView}>
                <Icon name="map-marker" size={20} color="black" />
                <Text
                  style={styles.text}
                  numberOfLines={1}
                  ellipsizeMode="middle"
                >
                  {profile?.place}
                  {profile?.place && distance_in_meters && ', '}
                  {distance_label}
                </Text>
              </View>
            )}
          </View>
          <View style={styles.lineView} />
          {profile?.moreAboutMe && profile?.interests && (
            <View style={styles.tagContainer}>
              {Object.entries(profile.moreAboutMe).map(categ =>
                categ[1].map(e => (
                  <Tag
                    label={t(`moreAboutMe.${e}`)}
                    key={e}
                    selected
                    icon={iconsMap[categ[0]]}
                  />
                )),
              )}
              {profile.interests.map(item => (
                <Tag label={t(`myInterests.${item}`)} key={item} selected />
              ))}
            </View>
          )}
          {profile?.bio && (
            <View style={styles.bioView}>
              <Text style={styles.bioText}>"{profile?.bio}"</Text>
            </View>
          )}

          <View style={styles.instagramView}>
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
          {!isTutorialCard && (
            <>
              <Button
                mode="outlined"
                style={styles.reportButton}
                onPress={() => setReportDialogOpen(true)}
              >
                {t('report.reportThisUser')}
              </Button>

              <Button
                mode="outlined"
                style={styles.blockButton}
                onPress={() => openBlockAlert()}
              >
                {t('report.blockThisUser')}
              </Button>
            </>
          )}
        </ScrollView>
      </View>
      <ReportDialog
        user={user}
        open={reportDialogOpen}
        onClose={() => setReportDialogOpen(false)}
        onReported={() => {
          onClose();
          onReported();
        }}
        matchId={matchId}
      />
    </Modal>
  );
};

export default UserDetailsModal;
