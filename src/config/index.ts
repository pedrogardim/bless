interface Config {
  apiUrl: string;
  socketUrl: string;
  expo: {
    androidClientId: string;
    iosClientId: string;
    expoClientId: string;
  };
}

const urlSettings = {
  // backend in AWS
  production: {
    apiUrl:
      'http://blessserver-env.eba-3sriiffi.us-east-1.elasticbeanstalk.com/api/',
    socketUrl:
      'http://blessserver-env.eba-3sriiffi.us-east-1.elasticbeanstalk.com/',
  },
  // backend in Google Cloud Platform
  production2: {
    apiUrl: 'https://bless-servers.uc.r.appspot.com/api/v1',
    socketUrl: 'https://bless-servers.uc.r.appspot.com/',
  },
  // backend local
  development: {
    apiUrl: 'http://192.168.1.40:8080/api/v1',
    socketUrl: 'http://192.168.1.40:8080',
  },
};

const env = 'development';
// const env = 'production2';

// const config: Config = settings[env];

const config: Config = {
  expo: {
    androidClientId:
      '784468902615-3948l7hcj63d7eja1586jmr6ipqer30k.apps.googleusercontent.com',
    iosClientId:
      '784468902615-amcsktf8quidb3o2k0c2irg6bc3klfgj.apps.googleusercontent.com',
    expoClientId:
      '784468902615-c1ck81vgq15r5t8i0lor4r5sv44kb7h7.apps.googleusercontent.com',
  },
  ...urlSettings[env],
};

export default config;
