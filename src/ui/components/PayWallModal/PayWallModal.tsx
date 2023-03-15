import React, { useState, useEffect } from 'react';
import Constants from 'expo-constants';
import { useDispatch, useSelector } from 'react-redux';
import { View, TouchableOpacity, Modal, Image } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import Purchases from 'react-native-purchases';
import { LinearGradient } from 'expo-linear-gradient';
import { openURL } from 'expo-linking';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { closePayWallModalModal } from '@store/appStatusSlice';

//@ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { features } from './billingPlans';

import styles from './styles';

const { termsUrl, privacyUrl } = Constants.expoConfig.extra;

const PayWallModal = () => {
  const [currentOffering, setCurrentOffering] = useState(null);
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { payWallModalOpen } = useSelector((state: any) => state.appStatus);
  const dispatch = useDispatch();

  const insets = useSafeAreaInsets();

  const onClose = () => dispatch(closePayWallModalModal());

  const fetchOfferings = async () => {
    try {
      const offerings = await Purchases.getOfferings();
      setCurrentOffering(offerings.current);
    } catch (error) {
      console.log(error);
    }
  };

  const buyPackage = async pack => {
    try {
      const { customerInfo, productIdentifier } =
        await Purchases.purchasePackage(pack);
      // if (typeof customerInfo.entitlements.active.gold !== 'undefined') {
      console.log(customerInfo, productIdentifier);
      onClose();
      // }
    } catch (e) {
      if (!e.userCancelled) {
        console.log(e);
      }
    }
  };

  useEffect(() => {
    fetchOfferings();
  }, []);

  return (
    <Modal
      animationType="slide"
      visible={payWallModalOpen}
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
            {currentOffering?.availablePackages.map(pack => (
              <TouchableOpacity
                style={styles.pricingOptions}
                key={pack.product.offeringIdentifier}
                onPress={() => buyPackage(pack)}
              >
                <View style={styles.pricingOptionContent}>
                  <LinearGradient
                    colors={[colors.secondary, colors.primary]}
                    style={styles.optBackground}
                  />
                  <Text variant="headlineSmall" style={styles.optionText}>
                    {pack.product.title}
                  </Text>

                  <Text style={[styles.optionText, styles.priceText]}>
                    {pack.product.priceString}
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

export default PayWallModal;
