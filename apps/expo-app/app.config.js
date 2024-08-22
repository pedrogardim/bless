import 'dotenv/config';
import packagejson from './package.json';

let Config = {
  apiUrl: `${process.env.API_SERVER_URL}/api/v1`,
  socketUrl: process.env.API_SERVER_URL,
  termsUrl: 'https://agape-app.com/terms',
  privacyUrl: 'https://agape-app.com/privacy',
  deepLinkingDomain: 'https://agape-app.com',
  revenuecatCredentials: {
    iosRevCatKey: process.env.REVENUE_CAT_IOS_KEY,
    androidRevCatKey: process.env.REVENUE_CAT_ANDROID_KEY
  },
  googleCredentials: {
    androidClientId: process.env.GOOGLE_ANDROID_CLIENT_ID,
    iosClientId: process.env.GOOGLE_IOS_CLIENT_ID,
    expoClientId: process.env.GOOGLE_EXPO_CLIENT_ID
  },
  facebookCredentials: {
    appId: process.env.FACEBOOK_APP_ID,
    clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    redirectURI: process.env.FACEBOOK_REDIRECT_URI
  },
  storybookEnabled: process.env.STORYBOOK_ENABLED
};

if (process.env.APP_ENV === 'production') {
  // Config.apiUrl = 'https://api-production.agape-app.com/api/v1';
  // Config.socketUrl = 'https://socket-production.agape-app.com/';
  Config.apiUrl = 'https://agape-servers-dev.uc.r.appspot.com/api/v1';
  Config.socketUrl = 'https://agape-servers-dev.uc.r.appspot.com/';
} else if (process.env.APP_ENV === 'staging') {
  // Config.apiUrl = 'https://api-staging.agape-app.com/api/v1';
  // Config.socketUrl = 'https://socket-staging.agape-app.com/';
  Config.apiUrl = 'https://agape-servers-dev.uc.r.appspot.com/api/v1';
  Config.socketUrl = 'https://agape-servers-dev.uc.r.appspot.com/';
}

const config = () => {
  return {
    expo: {
      scheme: 'ls-bless',
      web: {
        bundler: 'metro'
      },
      name: 'Bless',
      slug: 'bless',
      version: packagejson.version,
      currentFullName: '@lightstand-io/bless',
      originalFullName: '@lightstand-io/bless',
      orientation: 'portrait',
      icon: './assets/images/icon.png',
      userInterfaceStyle: 'light',
      splash: {
        image: './assets/images/splash.png',
        resizeMode: 'contain',
        backgroundColor: '#343434'
      },

      ios: {
        googleServicesFile: './config/google-services.plist',
        supportsTablet: false,
        bundleIdentifier: 'io.lightstand.bless',
        buildNumber: '16',
        associatedDomains: ['applinks:agape-app.com'],
        infoPlist: {
          NSCameraUsageDescription:
            'Bless requires access to your camera to let you add pictures to your profile',
          NSPhotoLibraryUsageDescription:
            'Bless needs to access your camera roll so that you can upload images. Your images will not be shared without your permission',
          NSPhotoLibraryAddUsageDescription:
            'Bless needs to access your camera roll so that you can upload images. Your images will not be shared without your permission',
          NSLocationWhenInUseUsageDescription:
            'Bless requires your location so that we can show you people next you',
          NSLocationAlwaysUsageDescription:
            'Bless requires your location so that we can show you people next you',
          NSLocationAlwaysAndWhenInUseUsageDescription:
            'Bless requires your location so that we can show you people next you',
          NSLocationUsageDescription:
            'Bless requires your location so that we can show you people next you'
        }
      },

      android: {
        adaptiveIcon: {
          foregroundImage: './assets/images/adaptive-icon.png',
          backgroundColor: '#343434'
        },
        googleServicesFile: './config/google-services.json',
        package: 'io.lightstand.bless',
        versionCode: 16,
        intentFilters: [
          {
            action: 'VIEW',
            autoVerify: true,
            data: [
              {
                scheme: 'https',
                host: 'agape-app.com',
                pathPrefix: '/'
              }
            ],
            category: ['BROWSABLE', 'DEFAULT']
          }
        ]
      },

      owner: 'lightstand-io',
      runtimeVersion: {
        policy: 'sdkVersion'
      },
      plugins: [
        [
          'expo-build-properties',
          {
            android: {
              compileSdkVersion: 33
            },
            ios: {
              useFrameworks: 'static'
            }
          }
        ],
        'expo-router',
        'expo-localization',
        'expo-av',
        'expo-apple-authentication',
        [
          '@config-plugins/react-native-branch',
          {
            apiKey: 'key_live_asnirZ3rqg27asWwblx0emcoqsmohTID',
            iosAppDomain: 'aga-p.app.link'
          }
        ]
      ],
      extra: {
        eas: {
          projectId: 'f7baa76b-3543-4eb9-b3d9-fed763c41a7f'
        },
        ...Config
      }
    }
  };
};

export default config;
