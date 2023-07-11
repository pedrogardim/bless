module.exports = () => {
  return {
  expo: {
    scheme: "agape",
    web: {
      bundler: "metro"
    },
    name: "Agape",
    slug: "agape-app",

    android: {
      adaptiveIcon: {
        foregroundImage: './assets/images/adaptive-icon.png',
        backgroundColor: '#343434',
      },
      googleServicesFile: './config/google-services.json',
      package: 'com.agape.app',
      versionCode: 1,
      intentFilters: [
        {
          action: 'VIEW',
          autoVerify: true,
          data: [
            {
              scheme: 'https',
              host: 'blessapp.io',
              pathPrefix: '/',
            },
          ],
          category: ['BROWSABLE', 'DEFAULT'],
        },
      ],
    },

    owner: 'agape-tech',
    extra: {
      eas: {
        projectId: '2205fb32-f10e-4fc5-a77e-2e2d225a74b7',
      },
      storybookEnabled: process.env.STORYBOOK_ENABLED,
    }
  }
}
}