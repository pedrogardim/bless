import boom from 'boom';
import User from '../../modules/user/model';
import axios from 'axios';

export const sendPushNotification = async (req, reply) => {
  let { receiverId, title, text, data } = req.body;
  try {
    sendExpoPushNotification({ receiverId, title, text, data });
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const sendExpoPushNotification = async ({
  receiverId,
  title,
  text,
  data,
}) => {
  try {
    const user = await User.findById(receiverId);
    const expoPushIdList = user?.expoPushTokens;
    if (!expoPushIdList) return;

    const requests = expoPushIdList.map(expoPushToken => {
      const message = {
        to: expoPushToken,
        sound: 'default',
        title: title,
        body: text,
        data: data,
      };

      return axios.post('https://exp.host/--/api/v2/push/send', message, {
        headers: {
          Accept: 'application/json',
          'Accept-encoding': 'gzip, deflate',
          'Content-Type': 'application/json',
        },
      });
    });

    const result = await Promise.all(requests);

    //return result;
  } catch (err) {
    throw boom.boomify(err);
  }
};
