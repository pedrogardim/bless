const settings = {
    production: {
        apiUrl: "http://blessserver-env.eba-3sriiffi.us-east-1.elasticbeanstalk.com/api",
        socketUrl: "http://blessserver-env.eba-3sriiffi.us-east-1.elasticbeanstalk.com/"
    },
    development: {
        apiUrl: "http://192.168.1.40:3000/api",
        socketUrl: "http://192.168.1.40:3000"
    }
};

// const env = "development";
const env = "production";

export const config = settings[env];
