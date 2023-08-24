import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Message, ChatItem } from 'types/chat';

import moment from 'moment';
import 'moment/locale/es.js';
import 'moment/locale/pt.js';
import { BadgeCounter, Text, UserPhoto } from 'uikit';

interface ChatListItemProps {
  item: ChatItem;
  onPress: VoidFunction;
  className?: string;
  style?: object[];
}

const _sentDate = (lastMessage: Message) => {
  if (lastMessage?.createdAt) {
    return moment(new Date(lastMessage.createdAt)).fromNow(true);
  }
};

const ChatListItem: React.FC<ChatListItemProps> = ({
  item,
  onPress,
  style
}) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={style} className="flex-row items-center">
        <UserPhoto
          source={{ uri: item.userData.profileImage }}
          className="h-14 w-14 rounded-full mx-2 my-3"
          loadResolution="md"
        />
        <View className="flex-1 flex-row border-b border-gray-1 h-full items-center p-2">
          <View className="flex-1">
            <Text bold>{item.userData.name}</Text>
            <Text numberOfLines={1}>{item.lastMessage.text}</Text>
          </View>
          <View className="justify-center ml-2">
            <Text size="h7" bold className="text-gray-3">
              {_sentDate(item.lastMessage)}
            </Text>
            {/* <BadgeCounter variant="danger" label="1" /> */}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ChatListItem;
