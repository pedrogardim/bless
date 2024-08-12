import boom from 'boom';
import mongoose from 'mongoose';
import { sendTelegramNotification } from '../utils/telegram.js';
import twilio from 'twilio';
import User from '../../modules/user/model';

const AccessToken = twilio.jwt.AccessToken;
const VideoGrant = AccessToken.VideoGrant;

export const loginSignup = async (fastify, req, reply) => {
  try {
    const { key, userData } = req.body;

    // console.log('loginSignup key, userData', key, userData);
    const user = await User.findOne({ [key]: userData[key] });
    if (user === null) {
      // console.log('>>> creating user...');
      userData.createdAt = new Date();
      userData.lastLoginAt = new Date();
      userData.lastActivityAt = new Date();
      const createdUser = await User.create(userData);
      const tokenPayload = {
        userId: createdUser._id,
        email: createdUser.email,
      };
      const jwtToken = fastify.jwt.sign(tokenPayload, {
        expiresIn: '90 days',
      });

      const notificationMessage = `🟢 New user created
Name: ${createdUser.profile.firstName} ${createdUser.profile.lastName}
Email: ${createdUser.email}`;

      await sendTelegramNotification(notificationMessage);

      return { user: createdUser, jwtToken };
    } else {
      user.lastLoginAt = new Date();
      user.lastActivityAt = new Date();
      await User.updateOne({ _id: user._id }, { $set: user });
      const tokenPayload = {
        userId: user._id,
        email: user.email,
      };
      const jwtToken = fastify.jwt.sign(tokenPayload, {
        expiresIn: '90 days',
      });
      return { user, jwtToken };
    }
  } catch (err) {
    throw boom.boomify(err);
  }
};

export const updateUserActivity = async _id => {
  try {
    const result = await User.updateOne(
      { _id: mongoose.Types.ObjectId(_id) },
      { $set: { lastActivityAt: new Date() } },
    );
    return result;
  } catch (err) {
    throw boom.boomify(err);
  }
};

const twilioClient = twilio(
  process.env.TWILIO_API_KEY_SID,
  process.env.TWILIO_API_KEY_SECRET,
  { accountSid: process.env.TWILIO_ACCOUNT_SID },
);

const findOrCreateRoom = async roomId => {
  try {
    // see if the room exists already. If it doesn't, this will throw
    // error 20404.
    await twilioClient.video.v1.rooms(roomId).fetch();
  } catch (error) {
    // the room was not found, so create it
    if (error.code == 20404) {
      try {
        await twilioClient.video.v1.rooms.create({
          uniqueName: roomId,
          type: 'go',
        });
      } catch (error) {
        console.log(error);
      }
    } else {
      // let other errors bubble up
      throw error;
    }
  }
};

export const completeRoom = async roomId => {
  try {
    // close room and disconnectes all participants
    await twilioClient.video.v1.rooms(roomId).update({ status: 'completed' });
  } catch (error) {
    console.log(error);
  }
};

const getAccessToken = (roomId, userId) => {
  const token = new AccessToken(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_API_KEY_SID,
    process.env.TWILIO_API_KEY_SECRET,
    { identity: userId },
  ); // Set the Identity of this token

  const videoGrant = new VideoGrant({
    room: roomId,
  });

  token.addGrant(videoGrant);
  return token.toJwt();
};

export const joinVideoRoom = async (req, reply) => {
  try {
    let { roomId, userId } = req.params;

    if (!roomId || !userId) {
      return reply.status(500).send('Username and room parameter is required');
    }

    findOrCreateRoom(roomId);

    const token = getAccessToken(roomId, userId);
    return token;
  } catch (err) {
    throw boom.boomify(err);
  }
};
