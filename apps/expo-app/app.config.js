import 'dotenv/config';
import packagejson from './package.json';

let Config = {
  apiUrl: `${process.env.API_SERVER_URL}/api/v1`,
  socketUrl: process.env.API_SERVER_URL,
  termsUrl: 'https://vine.lightstand.io/terms',
  privacyUrl: 'https://vine.lightstand.io/privacy',
  deepLinkingDomain: 'https://vine.lightstand.io',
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
  Config.apiUrl = 'https://vine-xqrby.ondigitalocean.app/api/v1';
  Config.socketUrl = 'https://vine-xqrby.ondigitalocean.app/';
} else if (process.env.APP_ENV === 'staging') {
  Config.apiUrl = 'https://vine-xqrby.ondigitalocean.app/api/v1';
  Config.socketUrl = 'https://vine-xqrby.ondigitalocean.app/';
}

const config = () => {
  return {
    expo: {
      scheme: 'ls-vine',
      web: {
        bundler: 'metro'
      },
      name: 'Vine',
      slug: 'vine',
      version: packagejson.version,
      currentFullName: '@lightstand-io/vine',
      originalFullName: '@lightstand-io/vine',
      orientation: 'portrait',
      icon: './assets/images/icon.png',
      userInterfaceStyle: 'light',
      splash: {
        image: './assets/images/splash.png',
        resizeMode: 'contain',
        backgroundColor: '#FFFFFF'
      },

      ios: {
        googleServicesFile: './credentials/google-services.plist',
        supportsTablet: false,
        bundleIdentifier: 'io.lightstand.vine',
        buildNumber: '16',
        associatedDomains: ['applinks:vine.lightstand.io'],
        infoPlist: {
          NSCameraUsageDescription:
            'Vine requires access to your camera to let you add pictures to your profile',
          NSPhotoLibraryUsageDescription:
            'Vine needs to access your camera roll so that you can upload images. Your images will not be shared without your permission',
          NSPhotoLibraryAddUsageDescription:
            'Vine needs to access your camera roll so that you can upload images. Your images will not be shared without your permission',
          NSLocationWhenInUseUsageDescription:
            'Vine requires your location so that we can show you people next you',
          NSLocationAlwaysUsageDescription:
            'Vine requires your location so that we can show you people next you',
          NSLocationAlwaysAndWhenInUseUsageDescription:
            'Vine requires your location so that we can show you people next you',
          NSLocationUsageDescription:
            'Vine requires your location so that we can show you people next you'
        }
      },

      android: {
        adaptiveIcon: {
          foregroundImage: './assets/images/adaptive-icon.png',
          backgroundColor: '#FFFFFF'
        },
        googleServicesFile: './credentials/google-services.json',
        package: 'io.lightstand.vine',
        versionCode: 16,
        intentFilters: [
          {
            action: 'VIEW',
            autoVerify: true,
            data: [
              {
                scheme: 'https',
                host: 'vine.direct',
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
            apiKey: 'REDACTED',
            iosAppDomain: 'vine.direct'
          }
        ]
      ],
      extra: {
        eas: {},
        ...Config
      }
    }
  };
};

export default config;
