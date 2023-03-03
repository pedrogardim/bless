interface Config {
  apiUrl: string;
  socketUrl: string;
  googleCredentials: {
    androidClientId: string;
    iosClientId: string;
    expoClientId: string;
  };
  facebookCredentials: {
    appId: string;
    clientSecret: string;
    redirectURI: string;
  };
  legalLinks: {
    termsUrl: string;
    privacyUrl: string;
  };
}

const urlSettings = {
  // backend in Google Cloud Platform
  production: {
    apiUrl: 'https://bless-app-servers.uk.r.appspot.com/api/v1',
    socketUrl: 'https://bless-app-servers.uk.r.appspot.com/',
  },
  // backend local
  development: {
    apiUrl: 'http://192.168.1.46:8080/api/v1',
    socketUrl: 'http://192.168.1.46:8080',
  },
};

// const env = 'development';
const env = 'production';

// const config: Config = settings[env];

const legalLinks = {
  termsUrl: 'https://virtualcase.io/termsandconditions',
  privacyUrl: 'https://virtualcase.io/privacy',
};

const config: Config = {
  googleCredentials: {
    androidClientId:
      '643180477291-6vmh1ouh9681kb8pf7alqqmfm0llrmus.apps.googleusercontent.com',
    iosClientId:
      '643180477291-v6rvfgarjoup3se0rq8l9nk5j8blv3fa.apps.googleusercontent.com',
    expoClientId:
      '643180477291-ibkiphgt0atig2h6ifnbo0krtjqlrug0.apps.googleusercontent.com',
  },
  facebookCredentials: {
    appId: '1225907895006040',
    clientSecret: '074a6b83783f1f403abb41ec27035695',
    redirectURI: 'https://auth.expo.io/@virtualcase-tech/bless-app',
  },
  ...urlSettings[env],
  legalLinks,
};

export default config;
