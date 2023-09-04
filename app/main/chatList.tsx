import React, { useEffect, useState } from 'react';
import { RefreshControl } from 'react-native';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { ScrollContainer, Container, Input, Banner } from 'uikit';
import { ChatListItem, NoResults, LoadingIndicator } from 'components';
import { useGetUserMatchesQuery } from 'store/matchApi';
import { searchValidation } from 'utils/searchUtils';

export default function ChatList() {
  const { t } = useTranslation();
  const [searchValue, setSearchValue] = useState<string>('');
  const router = useRouter();
  const { appUser } = useSelector(state => state.appUser);
  const {
    data: chatList,
    isLoading,
    refetch
  } = useGetUserMatchesQuery(appUser._id);

  const onItemPress = async (chat: any) => {
    router.push({
      pathname: '/chat',
      params: {
        matchId: chat._id,
        userId: chat.userData._id
      }
    });
  };

  useEffect(() => {
    //updateLastMessage replaced by force refetch each time user enters chatList
    refetch();
  }, []);

  return (
    <Container className="p-0" safeArea="none">
      <Input
        placeholder={t('chat.search')}
        value={searchValue}
        onChange={setSearchValue}
        icon="magnify"
        className="mb-3"
      />
      {isLoading && <LoadingIndicator showBackground={false} />}
      {!isLoading && (
        <ScrollContainer
          refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={refetch} />
          }
          className="flex-1"
        >
          {chatList?.length === 0 && <NoResults variant="chats" />}
          {chatList?.length > 0 && (
            <>
              {/* TODO:search name from BE*/}
              {chatList
                .filter(chat =>
                  searchValidation(chat.userData.name, searchValue)
                )
                .map(chat => (
                  <ChatListItem
                    item={chat}
                    key={chat._id}
                    onPress={() => onItemPress(chat)}
                  />
                ))}
              <Banner
                variant="warning"
                title={t('chat.chatlistBannerTitle')}
                text={t('chat.chatlistNumBannerText')}
                className="my-6"
              />
            </>
          )}
        </ScrollContainer>
      )}
    </Container>
  );
}
