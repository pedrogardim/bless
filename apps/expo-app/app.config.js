import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import packagejson from './package.json';

const googleServicesPlist = './credentials/google-services.plist';
const googleServicesJson = './credentials/google-services.json';

let Config = {
  apiUrl: `${process.env.API_SERVER_URL}/api/v1`,
  socketUrl: process.env.API_SERVER_URL,
  trpcUrl: `${process.env.API_SERVER_URL}/trpc`,
  termsUrl: 'https://bless.lightstand.io/terms',
  privacyUrl: 'https://bless.lightstand.io/privacy',
  deepLinkingDomain: 'https://bless.direct',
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
  Config.apiUrl = 'https://bless-xqrby.ondigitalocean.app/api/v1';
  Config.socketUrl = 'https://bless-xqrby.ondigitalocean.app/';
} else if (process.env.APP_ENV === 'staging') {
  Config.apiUrl = 'https://bless-xqrby.ondigitalocean.app/api/v1';
  Config.socketUrl = 'https://bless-xqrby.ondigitalocean.app/';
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
        backgroundColor: '#FFFFFF'
      },

      ios: {
        ...(fs.existsSync(path.join(__dirname, googleServicesPlist))
          ? { googleServicesFile: googleServicesPlist }
          : {}),
        supportsTablet: false,
        bundleIdentifier: 'io.lightstand.bless',
        buildNumber: '16',
        associatedDomains: ['applinks:bless.lightstand.io'],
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
          backgroundColor: '#FFFFFF'
        },
        ...(fs.existsSync(path.join(__dirname, googleServicesJson))
          ? { googleServicesFile: googleServicesJson }
          : {}),
        package: 'io.lightstand.bless',
        versionCode: 16,
        intentFilters: [
          {
            action: 'VIEW',
            autoVerify: true,
            data: [
              {
                scheme: 'https',
                host: 'bless.direct',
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
              compileSdkVersion: 35,
              targetSdkVersion: 35,
              minSdkVersion: 24
            },
            ios: {
              useFrameworks: 'static',
              deploymentTarget: '15.1'
            }
          }
        ],
        'expo-router',
        'expo-localization',
        'expo-av',
        'expo-apple-authentication'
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
