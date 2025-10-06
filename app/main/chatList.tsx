import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useRouter } from "expo-router";
import { ScrollContainer, Container, Input, Banner } from "uikit";
import { ChatListItem, NoResults, LoadingIndicator, CustomRefreshControl } from "components";
import { useMatches } from "hooks/useMatches";
import { searchValidation } from "utils/searchUtils";
import { useAppUserSelector } from "hooks/useAppUser";

export default function ChatList() {
  const { t } = useTranslation();
  const [searchValue, setSearchValue] = useState<string>("");
  const router = useRouter();
  const { appUser } = useAppUserSelector();
  const { matches: chatList, isLoading, refetch } = useMatches();

  const onItemPress = async (match: any) => {
    const otherUser = appUser?.id === match.user1.id ? match.user2 : match.user1;
    router.push({
      pathname: "/chat",
      params: {
        matchId: match.id,
        userId: otherUser.id,
      },
    });
  };

  useEffect(() => {
    //updateLastMessage replaced by force refetch each time user enters chatList
    refetch();
  }, []);

  return (
    <Container safeArea="none">
      <Input
        placeholder={t("chat.search")}
        value={searchValue}
        onChange={setSearchValue}
        icon="magnify"
        className="mb-3"
      />
      {isLoading && <LoadingIndicator showBackground={false} />}
      {!isLoading && (
        <ScrollContainer
          refreshControl={<CustomRefreshControl refreshing={isLoading} onRefresh={refetch} />}
          className="flex-1"
        >
          {chatList?.length === 0 && <NoResults variant="chats" />}
          {chatList?.length > 0 && (
            <>
              {/* TODO:search name from BE*/}
              {chatList
                .filter((match) => {
                  const otherUser = appUser?.id === match.user1.id ? match.user2 : match.user1;
                  const userName = `${otherUser.firstName} ${otherUser.lastName || ""}`.trim();
                  return searchValidation(userName, searchValue);
                })
                .map((match) => (
                  <ChatListItem item={match} key={match.id} onPress={() => onItemPress(match)} />
                ))}
              <Banner
                variant="warning"
                title={t("chat.chatlistBannerTitle")}
                text={t("chat.chatlistNumBannerText")}
                className="my-6"
              />
            </>
          )}
        </ScrollContainer>
      )}
    </Container>
  );
}
