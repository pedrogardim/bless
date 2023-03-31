import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, Modal, Image, Alert } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { openURL } from 'expo-linking';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import useSubscription from '@hooks/useSubscription';
import Constants from 'expo-constants';
import { closePayWallModalModal } from '@store/appStatusSlice';
import Spinner from '@components/Spinner/Spinner';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { features } from './billingPlans';
import styles from './styles';

const { termsUrl, privacyUrl } = Constants.expoConfig.extra;

const PayWallModal = () => {
  const [currentOffering, setCurrentOffering] = useState();
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { payWallModalOpen } = useSelector(state => state.appStatus);
  const { isLoading, fetchOfferings, buyPackage } = useSubscription();

  const dispatch = useDispatch();

  const insets = useSafeAreaInsets();

  const closeModal = () => dispatch(closePayWallModalModal());

  const handleBuyPackage = async pack => {
    await buyPackage(pack);
    closeModal();
  };

  useEffect(() => {
    const getOffers = async () => {
      const offerings = await fetchOfferings();
      setCurrentOffering(offerings);
    };
    getOffers();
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
          <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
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
              {currentOffering?.availablePackages?.map(pack => (
                <TouchableOpacity
                  style={styles.pricingOptions}
                  key={pack.product.identifier}
                  onPress={() => handleBuyPackage(pack)}
                >
                  <View style={styles.pricingOptionContent}>
                    <LinearGradient
                      colors={[colors.secondary, colors.primary]}
                      style={styles.optBackground}
                    />
                    <Text variant="headlineSmall" style={styles.optionText}>
                      {pack.product.title?.replace('(Bless)', '')}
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
