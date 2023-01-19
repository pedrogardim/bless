import React, { useContext } from 'react'
import { useTheme, useTranslations } from 'dopenative'

const regexForNames = /^[a-zA-Z]{2,25}$/
const regexForPhoneNumber = /\d{9}$/
const regexForAge = /[0-9]/g

export const ConfigContext = React.createContext({})

export const ConfigProvider = ({ children }) => {
  const { theme } = useTheme()
  const { localized } = useTranslations()
  const config = {
    isSMSAuthEnabled: false,
    isGoogleAuthEnabled: true,
    isAppleAuthEnabled: true,
    isFacebookAuthEnabled: true,
    forgotPasswordEnabled: true,
    appIdentifier: 'rn-dating-android',
    facebookIdentifier: '694630401831865',
    webClientId:
      '414558379157-fnt8pec8jpf44qmhk383053fcmlme020.apps.googleusercontent.com',
    onboardingConfig: {
      welcomeTitle: localized('Welcome to Bless'),
      welcomeCaption: localized(
        'Match and chat with people you like from your area',
      ),
      welcomeSignUp: localized('Is your first time here?'),
      welcomeLogin: localized('or do login'),
      walkthroughScreens: [
        {
          icon: require('../assets/images/BlessFireIcon.png'),
          title: localized('Comunidade Bless'),
          description: localized(
            'Conheça alguém com os mesmos valores que os seus, perto de você',
          ),
        },
        {
          icon: require('../assets/images/chat.png'),
          title: localized('Se expresse!'),
          description: localized(
            'Monte um perfil baseado em sua fé e gostos para que outros possam te conhecer',
          ),
        },
        {
          icon: require('../assets/images/chat-2.png'),
          title: localized('Converse!'),
          description: localized(
            'Bata um papo com as pessoas que você encontrar',
          ),
        },
        {
          icon: require('../assets/icons/cross.png'),
          title: localized('Encontro Cristão'),
          description: localized(
            'Nunca foi tão fácil encontrar aquela pessoa que você sempre buscou',
          ),
        },
      ],
    },
    onboardingSteps: [
      {
        title: localized('Welcome to Bless'),
        type: 'conditions',
        texts: [
          {
            title: 'Comunidade Bless',
            text: 'Buscamos ser uma benção na Igreja brasileira, conectando cristãos de diferentes denominações, mas com os mesmos valores.',
          },
          {
            title: 'Respeito e honestidade',
            text: 'Como cristãos, devemos sempre buscar refletir o amor que Ele nos mostrou, seja em pessoa, ou online.',
          },
          {
            title: 'Seja você mesmo',
            text: 'É importante que os seus dados, como foto e idade, correspondam fielmente a quem você é.',
          },
        ],
        button: localized('Accept'),
        key: 'conditions',
      },
      {
        title: localized('My name is'),
        type: 'text',
        key: 'name',
        placeholder: localized('Name'),
        invalidText: localized(
          'The name you inserted is too short or too long, or have special characters',
        ),
      },
      {
        title: localized('Birthday'),
        type: 'date',
        key: 'birthday',
        invalidText: localized('Only users over 18 can use Bless'),
      },
      {
        title: localized('I am'),
        type: 'gender',
        options: ['male', 'female'],
        key: 'gender',
      },
      {
        title: localized('Vivo em'),
        type: 'text',
        key: 'place',
        placeholder: 'Ex: São Paulo, Salvador',
        description: 'Cidade onde você vive',
        invalidText: localized(
          'The place you inserted is too short or too long, or have special characters',
        ),
      },
      {
        title: localized('Photo Upload'),
        type: 'photo',
        key: 'photos',
        invalidText: localized('Please, choose at least one photo'),
      },
      {
        title: localized('How would you describe your faith?'),
        type: 'text',
        key: 'faithdescription',
        description:
          'Aqui você pode resumir sua fé em uma frase. Pode ter a ver com a sua relação com Deus, denominação, forma de adorar ou versículo.',
        placeholder: 'Ex: Eu amo Jesus, Pentecostal 🙌',
        invalidText: localized('Your description is too short or too long'),
      },
    ],
    privacyPolicyLink: 'https://www.blessapp.io/privacy-policy/',
    editProfileFields: {
      sections: [
        {
          title: localized('PUBLIC PROFILE'),
          fields: [
            {
              displayName: localized('Your name'),
              type: 'text',
              editable: true,
              regex: regexForNames,
              key: 'name',
              placeholder: localized('Your name'),
            },
            {
              displayName: localized('Age'),
              type: 'text',
              editable: true,
              regex: regexForAge,
              key: 'age',
              placeholder: localized('Your age'),
            },
            {
              displayName: localized('Bio'),
              type: 'text',
              editable: true,
              key: 'bio',
              placeholder: localized('Your bio'),
            },
            {
              displayName: localized('School'),
              type: 'text',
              editable: true,
              key: 'school',
              placeholder: localized('Your bio'),
            },
          ],
        },
        {
          title: localized('PRIVATE DETAILS'),
          fields: [
            {
              displayName: localized('E-mail Address'),
              type: 'text',
              editable: false,
              key: 'email',
              placeholder: 'Your email address',
            },
            {
              displayName: localized('Phone Number'),
              type: 'text',
              editable: true,
              regex: regexForPhoneNumber,
              key: 'phone',
              placeholder: localized('Your phone number'),
            },
          ],
        },
      ],
    },
    userSettingsFields: {
      sections: [
        {
          title: localized('DISCOVERY'),
          fields: [
            {
              displayName: localized('Show me on Bless'),
              type: 'switch',
              editable: true,
              key: 'show_me',
              value: true,
            },
            {
              displayName: localized('Distance Radius'),
              type: 'select',
              options: ['5', '10', '15', '25', '50', '100', 'unlimited'],
              displayOptions: [
                localized('5 miles'),
                localized('10 miles'),
                localized('15 miles'),
                localized('25 miles'),
                localized('50 miles'),
                localized('100 miles'),
                localized('Unlimited'),
              ],
              editable: true,
              key: 'distance_radius',
              value: 'Unlimited',
            },
            {
              displayName: localized('Gender Preference'),
              type: 'select',
              options: ['female', 'male', 'all'],
              displayOptions: [
                localized('Female'),
                localized('Male'),
                localized('All'),
              ],
              editable: true,
              key: 'gender_preference',
              value: 'All',
            },
          ],
        },
        {
          title: localized('PUSH NOTIFICATIONS'),
          fields: [
            {
              displayName: localized('New matches'),
              type: 'switch',
              editable: true,
              key: 'push_new_matches_enabled',
              value: true,
            },
            {
              displayName: localized('Messages'),
              type: 'switch',
              editable: true,
              key: 'push_new_messages_enabled',
              value: true,
            },
            {
              displayName: localized('Super Likes'),
              type: 'switch',
              editable: true,
              key: 'push_super_likes_enabled',
              value: true,
            },
            {
              displayName: localized('Top Picks'),
              type: 'switch',
              editable: true,
              key: 'push_top_picks_enabled',
              value: true,
            },
          ],
        },
        {
          title: '',
          fields: [
            {
              displayName: localized('Blocked Users'),
              type: 'button',
              key: 'blockedusers',
            },
          ],
        },
        {
          title: '',
          fields: [
            {
              displayName: localized('Save'),
              type: 'button',
              key: 'savebutton',
            },
          ],
        },
        {
          title: '',
          fields: [
            {
              displayName: localized('Logout'),
              type: 'button',
              key: 'logout',
            },
          ],
        },
        {
          title: '',
          fields: [
            {
              displayName: localized('Delete account'),
              type: 'button',
              key: 'deleteaccount',
            },
          ],
        },
      ],
    },
    contactUsFields: {
      sections: [
        {
          title: localized('CONTACT'),
          fields: [
            {
              displayName: localized('Address'),
              type: 'text',
              editable: false,
              key: 'push_notifications_enabled',
              value: '142 Steiner Street, San Francisco, CA, 94115',
            },
            {
              displayName: localized('E-mail us'),
              //value: 'florian@instamobile.io',
              type: 'text',
              editable: false,
              key: 'email',
              placeholder: localized('Your email address'),
            },
          ],
        },
        {
          title: '',
          fields: [
            {
              displayName: localized('Call Us'),
              type: 'button',
              key: 'savebutton',
            },
          ],
        },
      ],
    },
    dailySwipeLimit: 10,
    subscriptionSlideContents: [
      {
        title: localized('Go VIP'),
        description: localized(
          'When you subscribe, you get unlimited daily swipes, undo actions, VIP badge and more',
        ),
        src: require('../assets/images/fencing.png'),
        icon: theme.icons.bolt,
      },
      {
        title: localized('Undo Actions'),
        description: localized('Get undo swipe actions when you subscribe'),
        src: require('../assets/images/vip_1.png'),
        icon: theme.icons.undo,
      },
      {
        title: localized('Vip Badge'),
        description: localized(
          'Stand out with vip badge amongst other swipes when you subscribe',
        ),
        src: require('../assets/images/vip_2.png'),
        icon: theme.icons.verified,
      },
      {
        title: localized('Enjoy Unlimited Access'),
        description: localized(
          'Get unlimited app access and more features to come',
        ),
        src: require('../assets/images/vip-pass.png'),
        icon: theme.icons.awesome,
      },
    ],
    contactUsPhoneNumber: '+16504859694',
    IAP_SHARED_SECRET: '699db7fcf10c4922bf148caf334c89c6',
    IAP_SKUS: Platform.select({
      ios: [
        'com.instaswipey.FreeTrial.InstaswipeyAutoRenewableSubscriptionByMonth',
        'com.instaswipey.FreeTrial.InstaswipeyAutoRenewableSubscriptionByYear',
      ],
      android: ['annual_vip_subscription', 'monthly_vip_subscription'],
    }),
  }

  return (
    <ConfigContext.Provider value={config}>{children}</ConfigContext.Provider>
  )
}

export const useConfig = () => useContext(ConfigContext)
