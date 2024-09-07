import pino from "pino";

export const logger = pino({
  transport: {
    target: "pino-pretty",
    options: {
      singleLine: true,
      //   translateTime: "yyyy-mm-dd HH:MM:ss", // Format the timestamp
      ignore: "pid,hostname,reqId,req,res,responseTime", // Remove unnecessary fields
      messageFormat: "{req.method}{res.statusCode} | {req.url}{responseTime} - {msg}", // Custom log format
    },
  },
});
