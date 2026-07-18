export const getTestDbUri = () => {
  const workerId = process.env.VITEST_POOL_ID ?? "0";
  const baseUri = process.env.MONGODB_TEST_URI || "REDACTED";
  return `${baseUri}_${workerId}`;
};
