import React from 'react';
import { ScrollView, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Text, Icon } from 'uikit';
import { useSelector } from 'react-redux';
import { energyRewards } from 'hooks/useRewards';

interface BannerCompleteProfileProps {
  style?: object[];
  className?: string;
}

const BannerCompleteProfile: React.FC<BannerCompleteProfileProps> = ({
  style
}) => {
  const { t } = useTranslation();
  const { appUser } = useSelector(state => state.appUser);
  const userRewards = appUser.rewards || {};

  return (
    <ScrollView
      className="rounded-xl bg-gray-0 gap-y-0 pt-2 pb-3 px-3 w-full flex-0 max-h-[200px]"
      style={style}
      contentContainerStyle={{ alignItems: 'center', paddingBottom: 16 }}
    >
      <Text size="h5" bold className="text-center mb-1">
        {t('profile.completeProfileBanner.title')}
      </Text>
      {Object.keys(energyRewards).map(key => {
        return (
          <View
            key={key}
            className="flex-row justify-between items-center w-full px-8"
          >
            <Text>{t(`profile.completeProfileBanner.${key}`)}</Text>
            <Icon
              className={userRewards[key] ? 'text-success' : 'text-danger'}
              name={userRewards[key] ? 'check' : 'close'}
            />
          </View>
        );
      })}
    </ScrollView>
  );
};

export default BannerCompleteProfile;
