import { BannerReferAFriend } from 'components/Banners';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { openURL } from 'expo-linking';
import Constants from 'expo-constants';
import useSubscription from 'hooks/useSubscription';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  View
} from 'react-native';
import { Icon, Modal, Spinner, Text, TextLink } from 'uikit';

const Feature: React.FC<{ label: string }> = ({ label }) => {
  return (
    <View className="flex flex-row mb-1">
      <Icon name="check-circle-outline" className="text-h3 mr-2" />
      <Text size="h4">{label}</Text>
    </View>
  );
};

export default function Paywall() {
  const { t } = useTranslation();
  const router = useRouter();
  const params = useLocalSearchParams();
  const [currentOffering, setCurrentOffering] = useState(undefined);
  const [showModal, setShowModal] = useState(true);
  const [modalParams, setModalParams] = useState(params);
  const { isLoading, setIsLoading, fetchOfferings, buyPackage } =
    useSubscription();
  const { termsUrl, privacyUrl } = Constants.expoConfig.extra;

  useEffect(() => {
    const getOffers = async () => {
      const offerings = await fetchOfferings();
      setCurrentOffering(offerings?.availablePackages);
    };
    getOffers();
  }, []);

  const handleBuyPackage = async identifier => {
    const packageToBuy = currentOffering?.find(
      pack => pack.identifier === identifier
    );
    try {
      await buyPackage(packageToBuy);
      setModalParams({
        title: t('paywall.successPaymentModal.title'),
        text: t('paywall.successPaymentModal.text'),
        ctaPrimaryLabel: t('paywall.successPaymentModal.ctaPrimaryLabel'),
        omitSecondaryLabel: 'true',
        ctaPrimaryClosePaywall: 'true'
      });
      setShowModal(true);
    } catch (error) {
      if (error.message.includes('Purchase was cancelled')) {
        console.log('Compra cancelada');
        setModalParams({
          title: t('paywall.cancelPaymentModal.title'),
          text: t('paywall.cancelPaymentModal.text'),
          ctaPrimaryLabel: t('paywall.cancelPaymentModal.ctaPrimaryLabel'),
          omitSecondaryLabel: 'true',
          ctaPrimaryClosePaywall: 'true'
        });
        setShowModal(true);
      } else {
        console.log(error);
        setModalParams({
          title: t('paywall.errorPaymentModal.title'),
          text: t('paywall.errorPaymentModal.text'),
          ctaPrimaryLabel: t('paywall.errorPaymentModal.ctaPrimaryLabel'),
          omitSecondaryLabel: 'true',
          ctaPrimaryClosePaywall: 'true'
        });
        setShowModal(true);
      }
      setIsLoading(false);
    }
  };

  return (
    <ScrollView>
      <ImageBackground
        source={require('assets/images/paywall-background.jpg')}
        resizeMode="cover"
        className="pt-4 flex-1 h-full"
      >
        {isLoading && <Spinner label={t('paywall.processingPayment')} />}

        <View className="absolute w-full h-full bg-background opacity-80 top-0 left-0 p-4 flex-1" />
        <View className="flex h-full justify-end p-4">
          <Text size="h1" bold className="text-warning mb-4">
            {t('paywall.title')}
          </Text>
          <Feature label={t('paywall.feature1')} />
          <Feature label={t('paywall.feature2')} />
          <Feature label={t('paywall.feature3')} />
          <Feature label={t('paywall.feature4')} />
          <Feature label={t('paywall.feature5')} />

          <View className="flex flex-row gap-2 items-center mt-3 mb-4">
            <TouchableOpacity
              className="flex-1 rounded-3xl bg-gray-2-60 justify-center items-center h-[147]"
              onPress={() => handleBuyPackage('24horas')}
            >
              <Text size="h2" bold>
                24
              </Text>
              <Text size="h5" bold>
                {t('paywall.hours')}
              </Text>
              <Text size="h3" bold className="text-gray-4 mt-2">
                <Text size="h7" bold className="text-gray-4 mt-2">
                  R$&nbsp;
                </Text>
                9
                <Text size="h7" bold className="text-gray-4 mt-2">
                  ,99
                </Text>
              </Text>
            </TouchableOpacity>
            <View className="flex-1 rounded-3xl bg-gray-3 border-4 border-warning items-center h-[167]">
              <View className="-mt-4 bg-warning py-1 px-2 rounded-full">
                <Text size="h7" bold className="text-background">
                  {t('paywall.popular')}
                </Text>
              </View>
              <TouchableOpacity
                className="items-center justify-center h-full -mt-3"
                onPress={() => handleBuyPackage('$rc_monthly')}
              >
                <Text size="h2" bold>
                  1
                </Text>
                <Text size="h5" bold>
                  {t('paywall.month')}*
                </Text>
                <Text size="h2" bold className="text-background mt-2">
                  <Text size="h7" bold className="text-background mt-2">
                    R$&nbsp;
                  </Text>
                  29
                  <Text size="h7" bold className="text-background mt-2">
                    ,99
                  </Text>
                </Text>
              </TouchableOpacity>
              <Icon
                name="gesture-tap-hold"
                className="absolute bottom-3 right-2 text-background"
              />
            </View>
            <TouchableOpacity
              className="flex-1 rounded-3xl bg-gray-2-60 justify-center items-center h-[147]"
              onPress={() => handleBuyPackage('$rc_six_month')}
            >
              <Text size="h2" bold>
                6
              </Text>
              <Text size="h5" bold>
                {t('paywall.months')}*
              </Text>
              <Text size="h3" bold className="text-gray-4 mt-2">
                <Text size="h7" bold className="text-gray-4 mt-2">
                  R$&nbsp;
                </Text>
                149
                <Text size="h7" bold className="text-gray-4 mt-2">
                  ,99
                </Text>
              </Text>
            </TouchableOpacity>
          </View>
          <Text size="h6" className="mb-4 text-center ">
            {t('paywall.disclaimer')}
          </Text>
          <BannerReferAFriend className="mb-2 bg-gray-2-60" />
          <View className="flex flex-row justify-between mt-4 mb-6 w-full">
            <TextLink
              onPress={() => openURL(termsUrl)}
              label={t('legal.termsAndConditions')}
              className="text-gray-4"
            />
            <TextLink
              onPress={() => openURL(privacyUrl)}
              align="center"
              label={t('legal.privacy')}
              className="text-gray-4"
            />
          </View>
        </View>
      </ImageBackground>
      <Modal
        key="modal"
        className="mx-4"
        title={(modalParams.title as string) || t('paywall.defaultModal.title')}
        text={(modalParams.text as string) || t('paywall.defaultModal.text')}
        show={showModal}
        onClose={() => setShowModal(false)}
        ctaPrimary={{
          label:
            (modalParams.ctaPrimaryLabel as string) ||
            t('paywall.defaultModal.ctaPrimaryLabel'),
          onPress: () => {
            setShowModal(false);
            if (modalParams.ctaPrimaryClosePaywall) {
              router.back();
            }
          }
        }}
        ctaSecondary={
          !modalParams.omitSecondaryLabel
            ? {
                label:
                  (modalParams.ctaSecondaryLabel as string) ||
                  t('paywall.defaultModal.ctaSecondaryLabel'),
                onPress: () => {
                  setShowModal(false);
                  // router.back();
                }
              }
            : undefined
        }
      />
    </ScrollView>
  );
}
