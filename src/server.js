import boom from 'boom';
import { build } from './app.js';

const start = async () => {
  try {
    const app = await build({ logger: true });
    await app.listen(process.env.PORT, '0.0.0.0');
  } catch (err) {
    throw boom.boomify(err);

    process.exit(1);
  }
};

start();
