const config = {
  env: process.env.NODE_ENV || 'production',
  port: process.env.PORT || 8080,
  mongo: {
    // host: "mongodb://localhost/bless",

    // Free instance em AWS
    // host: "mongodb+srv://andersonmiranda:6jxHNO7KHO3FeRXE@cluster0-dx3cd.mongodb.net/bless",

    // Serverless mongoDB em GCP
    host: 'mongodb+srv://andersonmiranda:6jxHNO7KHO3FeRXE@serverlessgcpbless.dx3cd.mongodb.net/bless',
    port: 27017,
  },
};

export default config;
