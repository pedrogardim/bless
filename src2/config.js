const config = {
  env: process.env.NODE_ENV || 'production',
  port: process.env.PORT || 8080,
  mongo: {
    // host: "REDACTED",

    // Free instance em AWS
    // host: "REDACTED",

    // Serverless mongoDB em GCP
    host: 'REDACTED',
    port: 27017,
  },
};

export default config;
