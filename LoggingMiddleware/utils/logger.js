import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const TEST_SERVER_URL = process.env.TEST_SERVER_URL;

export const Log = async (stack, level, pkg, message) => {
  const logData = {
    stack,
    level,
    package: pkg,
    message,
    timestamp: new Date().toISOString(),
  };

  try {
    await axios.post(TEST_SERVER_URL, logData);
    console.log("Log sent successfully:", logData);
  } catch (error) {
    console.error("Failed to send log:", error.message);
  }
};
