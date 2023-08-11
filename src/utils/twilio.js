import boom from 'boom';
import twilio from 'twilio';

const AccessToken = twilio.jwt.AccessToken;
const VideoGrant = AccessToken.VideoGrant;

const twilioClient = twilio(
  process.env.TWILIO_API_KEY_SID,
  process.env.TWILIO_API_KEY_SECRET,
  { accountSid: process.env.TWILIO_ACCOUNT_SID },
);

export const completeRoom = async roomId => {
  try {
    // close room and disconnectes all participants
    await twilioClient.video.v1.rooms(roomId).update({ status: 'completed' });
  } catch (error) {
    throw boom.boomify(error);
  }
};
