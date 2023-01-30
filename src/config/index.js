const settings = {
  production: {
    apiUrl:
      'http://blessserver-env.eba-3sriiffi.us-east-1.elasticbeanstalk.com/api',
    socketUrl:
      'http://blessserver-env.eba-3sriiffi.us-east-1.elasticbeanstalk.com/',
    realmId: '5cd15c19d5ec137ee0fc6635',
    expo: {
      androidClientId:
        '784468902615-3948l7hcj63d7eja1586jmr6ipqer30k.apps.googleusercontent.com',
      iosClientId:
        '784468902615-amcsktf8quidb3o2k0c2irg6bc3klfgj.apps.googleusercontent.com',
      expoClientId:
        '784468902615-c1ck81vgq15r5t8i0lor4r5sv44kb7h7.apps.googleusercontent.com',
    },
  },
  development: {
    apiUrl: 'http://192.168.1.40/api',
    socketUrl: 'http://192.168.1.40',
    realmId: '5cd15c19d5ec137ee0fc6635',

    expo: {
      androidClientId:
        '784468902615-3948l7hcj63d7eja1586jmr6ipqer30k.apps.googleusercontent.com',
      iosClientId:
        '784468902615-amcsktf8quidb3o2k0c2irg6bc3klfgj.apps.googleusercontent.com',
      expoClientId:
        '784468902615-c1ck81vgq15r5t8i0lor4r5sv44kb7h7.apps.googleusercontent.com',
    },
  },
};

const env = 'development';
// const env = 'production';

export default config = settings[env];
