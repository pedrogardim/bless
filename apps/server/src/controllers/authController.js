import boom from 'boom';
import mongoose from 'mongoose';
import { sendTelegramNotification } from '../utils/telegram.js';
import User from '../../modules/user/model';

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
