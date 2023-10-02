import React from 'react';
import { NoResults } from 'components';
import { ScrollContainer, ButtonIcon } from 'uikit';
import { SocialPost } from 'components';
import { mockUser } from 'utils/mockData/mockUser';
import { useRouter } from 'expo-router';

export default function Feed() {
  const router = useRouter();
  //TEMP
  //SocialPost with mock data, remove on implementation
  // return <NoResults variant="feed" />;
  return (
    <>
      <ScrollContainer>
        <SocialPost
          postData={{
            userId: '6437228d4704d30e67bca008',
            imageUrl: 'https://source.unsplash.com/random/900×700/?pizza',
            userData: {
              name: mockUser.profile.firstName,
              plan: mockUser.plan,
              profileImage: mockUser.profile.images[0]
            },
            category: 'cooking',
            caption:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
            createdAt: '2023-09-10T15:21:19Z',
            reactions: {
              abc: { type: 'like', profileImage: mockUser.profile.images[0] },
              abc1: { type: 'like', profileImage: mockUser.profile.images[1] },
              abc2: { type: 'like', profileImage: mockUser.profile.images[2] },
              abc3: { type: 'like', profileImage: mockUser.profile.images[3] },
              abc4: { type: 'like', profileImage: mockUser.profile.images[4] },
              abc6: { type: 'like', profileImage: mockUser.profile.images[5] },
              abc7: { type: 'like', profileImage: mockUser.profile.images[3] },
              abc8: { type: 'like', profileImage: mockUser.profile.images[0] },
              abc9: { type: 'like', profileImage: mockUser.profile.images[2] },
              bcs: { type: 'love', profileImage: mockUser.profile.images[1] },
              mkl: {
                type: 'like',
                profileImage: mockUser.profile.images[2]
              },
              sadf: { type: 'smile', profileImage: mockUser.profile.images[3] },
              das: { type: 'smile', profileImage: mockUser.profile.images[4] }
            }
          }}
        />
        <SocialPost
          postData={{
            userId: '6437228d4704d30e67bca008',
            imageUrl: 'https://source.unsplash.com/random/1280×720/?sea',
            userData: {
              name: mockUser.profile.firstName,
              plan: mockUser.plan,
              profileImage: mockUser.profile.images[0]
            },
            category: 'cooking',
            caption:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
            createdAt: '2023-09-09T15:21:19Z',
            reactions: {
              abc: { type: 'like', profileImage: mockUser.profile.images[0] },
              bcs: {
                type: 'dislike',
                profileImage: mockUser.profile.images[1]
              },
              false: {
                type: 'dislike',
                profileImage: mockUser.profile.images[2]
              },
              sadf: {
                type: 'dislike',
                profileImage: mockUser.profile.images[3]
              },
              das: { type: 'dislike', profileImage: mockUser.profile.images[4] }
            }
          }}
        />
        <SocialPost
          postData={{
            userId: '6437228d4704d30e67bca008',
            imageUrl: 'https://source.unsplash.com/random/720×1000/?mountain',
            userData: {
              name: mockUser.profile.firstName,
              plan: mockUser.plan,
              profileImage: mockUser.profile.images[0]
            },
            category: 'cooking',
            caption:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
            createdAt: '2023-08-20T15:21:19Z',
            reactions: {
              abc: { type: 'like', profileImage: mockUser.profile.images[0] },
              bcs: {
                type: 'dislike',
                profileImage: mockUser.profile.images[1]
              },
              false: {
                type: 'dislike',
                profileImage: mockUser.profile.images[2]
              },
              sadf: {
                type: 'dislike',
                profileImage: mockUser.profile.images[3]
              },
              das: { type: 'dislike', profileImage: mockUser.profile.images[4] }
            }
          }}
        />
      </ScrollContainer>
      <ButtonIcon
        onPress={() => router.push('modal/newpost')}
        className="absolute bottom-4 right-4"
        icon="image-plus"
        variant="primary"
        size="medium"
      />
    </>
  );
}
