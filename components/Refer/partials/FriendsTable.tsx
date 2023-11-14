import React from 'react';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { Text, Image, BadgeCounter, Icon } from 'uikit';

interface ReferralListItem {
  _id: string;
  profilePic: string;
  name: string;
  createdAt: string;
  '1day': string;
  '7day': string;
}

export default function FriendsTable({ items }: { items: ReferralListItem[] }) {
  const { t } = useTranslation();
  return (
    <View className="p-2 mt-2">
      <View className="flex-row px-4 py-1">
        <Text size="h4" bold className="text-gray-3 mr-auto">
          {t('referAFriend.friends.title')}
        </Text>
        <View className="w-12 justify-center">
          <BadgeCounter
            variant="success"
            label={t('referAFriend.friends.day')}
          />
        </View>
        <View className="w-12  justify-center">
          <BadgeCounter
            variant="warning"
            label={t('referAFriend.friends.week')}
          />
        </View>
      </View>
      {items &&
        items
          .filter(item => item.name && item.profilePic)
          .map(item => (
            <View key={item._id} className="flex-row p-2 items-center pl-4">
              <Image
                source={{ uri: item.profilePic }}
                className="w-12 h-12 rounded-full"
              />
              <View className="mr-auto ml-2">
                <Text bold>{item.name}</Text>
                <Text size="h7" className="text-gray-3">
                  {moment(
                    item['7day'] || item['1day'] || item['createdAt']
                  ).format('DD/MM/YY')}
                </Text>
              </View>
              <View className="w-12  justify-center">
                {item['1day'] && <Icon name="check" />}
              </View>
              <View className="w-12  justify-center">
                {item['7day'] && <Icon name="check" />}
              </View>
            </View>
          ))}
      {items.length === 0 && (
        <Text className="text-center text-gray-3 mt-3">
          {t('referAFriend.friends.noFriends')}
        </Text>
      )}
    </View>
  );
}
