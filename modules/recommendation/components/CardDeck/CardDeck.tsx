import DeckSwiper from "react-native-deck-swiper";
import UserCard from "../UserCard/UserCard";

import useSwipeCard from "modules/relation/application/useSwipeCard";

import SwipeScreenButtons from "./partials/SwipeScreenButtons";
import { Recommendation } from "../../../../types/recommendation/type";
import { UseTRPCQueryResult } from "@trpc/react-query/dist/shared";

interface CardDeckProps {
  recommendationsQuery: UseTRPCQueryResult<Recommendation[], unknown>;
}

export const CardDeck = ({ recommendationsQuery }: CardDeckProps) => {
  const {
    onUndo,
    swipePosition,
    swiperRef,
    isBlocked,
    cardIndex,
    ...deckProps
    // isAdCard,
    // isTutorialCard,
  } = useSwipeCard(recommendationsQuery);

  const { data: recommendations = [] } = recommendationsQuery;

  return (
    <>
      <DeckSwiper
        ref={swiperRef}
        animateCardOpacity={true}
        horizontalSwipe={!isBlocked}
        verticalSwipe={false}
        containerStyle={{
          flex: 1,
          padding: 8,
          paddingBottom: 0,
          backgroundColor: "transparent",
          height: "100%",
        }}
        cardStyle={{
          flex: 1,
          padding: 8,
          paddingBottom: 0,
          height: "100%",
        }}
        cards={recommendations}
        cardIndex={cardIndex}
        renderCard={
          (data) =>
            // data.tutorialCard ? (
            //   <TutorialCard index={index} />
            // ) : data.adCard ? (
            //   <AdCard data={data} isFocused={swiperCardIndex === index} />
            // ) : (
            data && <UserCard {...data} />
          // )
        }
        stackSize={4}
        infinite={false}
        showSecondCard={true}
        animateOverlayLabelsOpacity={true}
        cardVerticalMargin={0}
        cardHorizontalMargin={0}
        swipeBackCard={true}
        // overlayLabels={swipeOverlays}
        {...deckProps}
      />
      <SwipeScreenButtons
        className="absolute bottom-0 pb-2 mb-3"
        swipePosition={swipePosition}
        swiperRef={swiperRef}
        isSwiperBlocked={isBlocked}
        isAdCard={false} //TODO
        isSwiper={true}
        actions={{
          like: () => swiperRef.current?.swipeRight(),
          dislike: () => swiperRef.current?.swipeLeft(),
          superlike: () => swiperRef.current?.swipeTop(),
          undo: onUndo,
        }}
      />
    </>
  );
};

export default CardDeck;
