import React from 'react';
import Constants from 'expo-constants';
import { useDispatch, useSelector } from 'react-redux';
import { View, TouchableOpacity, Modal, Image } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { openURL } from 'expo-linking';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { closeUpgradePlanModal } from '@store/appStatusSlice';

//@ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { billingPlans, features } from './billingPlans';
import { formatBRL } from '../../../utils';

import styles from './styles';

const UpgradePlanModal = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { upgradePlanModalOpen } = useSelector((state: any) => state.appStatus);
  const dispatch = useDispatch();

  const insets = useSafeAreaInsets();

  const { termsUrl, privacyUrl } = Constants.expoConfig.extra.legalLinks;

  const onClose = () => dispatch(closeUpgradePlanModal());

  return (
    <Modal
      animationType="slide"
      visible={upgradePlanModalOpen}
      style={{ backgroundColor: colors.background }}
    >
      <View
        style={{
          ...styles.container,
          marginTop: insets.top,
          marginBottom: insets.bottom,
        }}
      >
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Icon name="close" size={24} />
        </TouchableOpacity>

        <View style={styles.mainSection}>
          <Image
            source={require('../../../../assets/images/blessGold.png')}
            style={styles.title}
          />
          <View style={styles.featuresView}>
            {features.map(feat => (
              <View style={styles.featureItem} key={feat.text}>
                <Icon
                  style={styles.featureIcon}
                  name={feat.icon}
                  color={colors.primary}
                  size={28}
                />
                <Text style={styles.featureText}>
                  {t(`subscription.features.${feat.text}`)}
                </Text>
              </View>
            ))}
          </View>
          <View style={styles.optionsContainer}>
            {billingPlans.map(opt => (
              <TouchableOpacity style={styles.pricingOptions} key={opt.option}>
                <View style={styles.pricingOptionContent}>
                  <LinearGradient
                    colors={[colors.secondary, colors.primary]}
                    style={styles.optBackground}
                  />
                  {opt.badge && (
                    <View style={styles.optionBadge}>
                      <Text style={styles.optionBadgeText}>{opt.badge}</Text>
                    </View>
                  )}
                  <Text variant="headlineLarge" style={styles.optionText}>
                    {opt.bigLabel}
                  </Text>
                  <Text style={styles.optionText}>
                    {t(`subscription.periods.${opt.label}`)}
                  </Text>
                  <Text style={[styles.optionText, styles.originalPriceText]}>
                    {formatBRL(opt.originalPrice)}
                  </Text>
                  <Text style={[styles.optionText, styles.priceText]}>
                    {formatBRL(opt.price)}
                  </Text>
                  <Text style={[styles.optionText, styles.monthlyPriceText]}>
                    {formatBRL(opt.montlyPrice) +
                      '/' +
                      t('subscription.periods.month').toLowerCase()}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            {t('subscription.autoCharge')}
            <Text
              style={[styles.footerText, styles.link]}
              onPress={() => openURL(privacyUrl)}
            >
              {t('legal.privacy')}
            </Text>
            {' & '}
            <Text
              style={[styles.footerText, styles.link]}
              onPress={() => openURL(termsUrl)}
            >
              {t('legal.termsAndConditions')}
            </Text>
          </Text>
        </View>
      </View>
    </Modal>
  );
};

export default UpgradePlanModal;
