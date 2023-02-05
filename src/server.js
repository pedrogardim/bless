import boom from "boom";
import { build } from "./app.js";

const app = build({ logger: true });

const start = async () => {
  try {
    await app.listen(process.env.PORT, "0.0.0.0");
  } catch (err) {
    throw boom.boomify(err);

    process.exit(1);
  }
};

start();
