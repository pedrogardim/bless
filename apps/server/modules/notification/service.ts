import User from "../user/model";
import axios from "axios";

const EXPO_PUSH_URL = "https://exp.host/--/api/v2/push/send";
const HEADERS = {
  Accept: "application/json",
  "Accept-encoding": "gzip, deflate",
  "Content-Type": "application/json",
};

export const sendExpoPushNotification = async ({
  receiverId,
  title,
  text,
  data,
}: {
  receiverId: string;
  title: string;
  text: string;
  data: Record<string, any>;
}) => {
  const user = await User.findById(receiverId);
  const expoPushIdList = user?.expoPushTokens;
  if (!expoPushIdList) return;

  const requests = expoPushIdList.map((expoPushToken) => {
    const message = {
      to: expoPushToken,
      sound: "default",
      title: title,
      body: text,
      data: data,
    };

    return axios.post(EXPO_PUSH_URL, message, {
      headers: HEADERS,
    });
  });

  const result = await Promise.all(requests);

  return result;
};
