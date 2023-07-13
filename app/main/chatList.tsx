import React, { useState } from 'react';
import { ScrollContainer, Container, Input, Banner } from 'uikit';
import { NoResults } from 'components';

import { chats as MOCK_CHAT } from '../../src/utils/mockData/chats';
import { ChatListItem } from 'components';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';

export default function ChatList() {
  const { t } = useTranslation();
  const [searchValue, setSearchValue] = useState<string>('');
  const router = useRouter();
  return (
    <Container className="p-0" safeArea="none">
      <Input
        placeholder={t('chat.search')}
        value={searchValue}
        onChange={setSearchValue}
        icon="magnify"
        className="mb-3"
      />
      <ScrollContainer>
        {MOCK_CHAT.length === 0 && <NoResults variant="chats" />}
        {MOCK_CHAT.map(chat => (
          <ChatListItem
            item={chat}
            key={chat._id}
            onPress={() => router.push('/chat')}
          />
        ))}
        <Banner
          variant="warning"
          title={t('chat.chatlistBannerTitle')}
          text={t('chat.chatlistNumBannerText')}
          className="my-4"
        />
      </ScrollContainer>
    </Container>
  );
}
