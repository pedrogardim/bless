import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, Modal, Image } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import Constants from 'expo-constants';

import Purchases from 'react-native-purchases';
import { LinearGradient } from 'expo-linear-gradient';
import { openURL } from 'expo-linking';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { updateUser } from '@store/appUserSlice';
import { closePayWallModalModal } from '@store/appStatusSlice';
import Spinner from '@ui/components/Spinner/Spinner';

//@ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { features } from './billingPlans';

import styles from './styles';

const { termsUrl, privacyUrl } = Constants.expoConfig.extra;

const PayWallModal = () => {
  const [currentOffering, setCurrentOffering] = useState(null);
  const [isLoading, setIsloading] = useState(false);
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { appUser } = useSelector(state => state.appUser);
  const { payWallModalOpen } = useSelector(state => state.appStatus);
  const dispatch = useDispatch();

  const insets = useSafeAreaInsets();

  const onClose = () => dispatch(closePayWallModalModal());

  const fetchOfferings = async () => {
    setIsloading(true);

    try {
      const offerings = await Purchases.getOfferings();
      setCurrentOffering(offerings.current);
      setIsloading(false);
    } catch (error) {
      console.log(error);
      setIsloading(false);
    }
  };

  const buyPackage = async pack => {
    setIsloading(true);

    try {
      const { customerInfo } = await Purchases.purchasePackage(pack);

      // if (typeof customerInfo.entitlements.active.gold !== 'undefined') {
      console.log(
        '>>>> PayWall entitlements.active',
        customerInfo.entitlements.active,
      );

      const targetPlan = !!customerInfo.entitlements.active.gold
        ? 'gold'
        : 'free';

      if (appUser.plan !== targetPlan) {
        appUser.plan = targetPlan;
        appUser.planExpirationDate =
          customerInfo.entitlements.active.gold?.expirationDate;

        console.log(
          '>>>> Login - Updating user plan',
          appUser.name,
          targetPlan,
        );

        await dispatch(updateUser(appUser._id, appUser));

        setIsloading(false);
      }

      onClose();
      // }
    } catch (e) {
      setIsloading(false);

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
      {isLoading && <Spinner label={t('subscription.processingOffer')} />}

      {!isLoading && (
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
              source={require('@assets/images/blessGold.png')}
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
                  key={pack.product.identifier}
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
      )}
    </Modal>
  );
};

export default PayWallModal;
